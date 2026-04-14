'use client';
import useSocketStore from '@/store/socket';
import {useCallback, useEffect, useRef} from 'react';
import {getCookie} from 'cookies-next/client';
import {SocketObserverType} from '@/types/socket';
import socketStore from '@/store/socket';
import {
  API_CONFIG,
  COOKIE_NAMES,
  MAX_RECONNECT_ATTEMPTS,
  SOCKET_ACTIONS,
  SOCKET_PING_INTERVAL_MS,
  SOCKET_RECONNECT_BASE_DELAY_MS,
} from "@/config";
import {getCookieName} from "@/lib/get-cookie-name";

export const useWebsocket = () => {
  const {
    setSocket,
    addMessage,
    reconnectAttempts,
    setReconnectAttempts,
    prevMessages,
    addObserver: addSocketObserver,
    addSubscription,
    setIsAuthenticated,
    clearSubscriptions,
  } = useSocketStore();

  const socket = useSocketStore((state) => state.socket);
  const pingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleSocketOpen = useCallback(() => {
    if (socket) {
      setReconnectAttempts(0);

      // Clear existing interval if any
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
      }

      pingIntervalRef.current = setInterval(() => {
        if (socket.readyState === WebSocket.OPEN) {
          socket.send('ping');
        }
      }, SOCKET_PING_INTERVAL_MS);

      // Send queued messages
      prevMessages.map((m) => socket.send(JSON.stringify(m)));

      // Auto-authenticate if user has token
      const token = getCookie(getCookieName(COOKIE_NAMES.AccessToken));
      if (token) {
        socket.send(JSON.stringify({ action: SOCKET_ACTIONS.Auth, token }));
      }
    }
  }, [prevMessages, setReconnectAttempts, socket]);

  const handleSocketMessage = useCallback(
    (event: MessageEvent) => {
      if (event.data === 'pong') return;

      const data = JSON.parse(event.data);
      const type = data.type;

      // Handle authentication responses
      if (type === SOCKET_ACTIONS.AuthSuccess) {
        setIsAuthenticated(true);
        return;
      }

      if (type === SOCKET_ACTIONS.AuthFailed) {
        setIsAuthenticated(false);
        return;
      }

      // Read current observers from store to avoid stale closure
      const currentObservers = socketStore.getState().observers;
      const observersToExecute = currentObservers.filter((observer) => observer.action === type);
      if (!observersToExecute.length) return;

      observersToExecute.forEach((observer) => observer.update(data));
    },
    [setIsAuthenticated],
  );

  const connect = useCallback(() => {
    // Connect without token - authentication happens via message
    setSocket(new WebSocket(`${API_CONFIG.websocketUrl}/ws`));
  }, [setSocket]);

  const subscribeEvent = useCallback(
    (action: string, name: string) => {
      // Check if already subscribed to prevent duplicates
      if (socketStore.getState().hasSubscription(name)) return;

      const message = {action, name};
      const currentSocket = socketStore.getState().socket;
      if (!currentSocket) return;

      if (currentSocket.readyState === WebSocket.OPEN) {
        currentSocket.send(JSON.stringify(message));
        addSubscription(name);
      } else if (currentSocket.readyState === WebSocket.CONNECTING) {
        addMessage(message);
        addSubscription(name);
      }
    },
    [addMessage, addSubscription],
  );

  const handleDisconnect = useCallback(() => {
    // Clear ping interval on disconnect
    if (pingIntervalRef.current) {
      clearInterval(pingIntervalRef.current);
      pingIntervalRef.current = null;
    }

    // Reset auth state and subscriptions on disconnect
    setIsAuthenticated(false);
    clearSubscriptions();

    if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
      const delay = SOCKET_RECONNECT_BASE_DELAY_MS * (reconnectAttempts + 1);
      setReconnectAttempts(socketStore.getState().reconnectAttempts + 1);
      setTimeout(() => {
        connect();
      }, delay);
    }
  }, [connect, reconnectAttempts, setReconnectAttempts, setIsAuthenticated, clearSubscriptions]);

  const addListener = useCallback((observer: SocketObserverType) => {
    addSocketObserver(observer);
  }, [addSocketObserver]);

  const authenticate = useCallback((token: string) => {
    const currentSocket = socketStore.getState().socket;
    if (currentSocket && currentSocket.readyState === WebSocket.OPEN) {
      currentSocket.send(JSON.stringify({ action: SOCKET_ACTIONS.Auth, token }));
    }
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.onopen = handleSocketOpen;
    socket.onmessage = handleSocketMessage;
    socket.onclose = handleDisconnect;
  }, [socket, handleDisconnect, handleSocketMessage, handleSocketOpen]);

  useEffect(() => {
    if (!socketStore.getState().socket) connect();
  }, [connect]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
      }
    };
  }, []);

  return {subscribeEvent, addListener, authenticate};
};