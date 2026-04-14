import { create } from 'zustand/react';
import { SocketObserverType } from '@/shared/types/socket-observer.type';

interface SocketStore {
  socket: WebSocket | null;
  observers: SocketObserverType[];
  setSocket: (socket: WebSocket) => void;
  addObserver: (observer: SocketObserverType) => void;
  prevMessages: { action: string; name: string }[];
  addMessage: (message: { action: string; name: string }) => void;
  reconnectAttempts: number;
  setReconnectAttempts: (reconnectAttempts: number) => void;
  subscribedEvents: Set<string>;
  addSubscription: (name: string) => void;
  hasSubscription: (name: string) => boolean;
  isAuthenticated: boolean;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  clearSubscriptions: () => void;
}

const useSocketStore = create<SocketStore>((set, get) => ({
  socket: null,
  observers: [],
  prevMessages: [],
  reconnectAttempts: 0,
  subscribedEvents: new Set<string>(),
  isAuthenticated: false,
  setSocket: (socket: WebSocket) =>
    set((prevState) => {
      return {
        ...prevState,
        socket,
      };
    }),
  addObserver: (observer: SocketObserverType) =>
    set((prevState) => {
      const filteredObservers = prevState.observers.filter((o) => o.id !== observer.id);
      return {
        ...prevState,
        observers: [...filteredObservers, observer],
      };
    }),
  addMessage: (message: { action: string; name: string }) =>
    set((prevState) => ({
      ...prevState,
      prevMessages: [...prevState.prevMessages, message],
    })),
  setReconnectAttempts: (reconnectAttempts: number) =>
    set((prevState) => ({ ...prevState, reconnectAttempts })),
  addSubscription: (name: string) =>
    set((prevState) => {
      const newSet = new Set(prevState.subscribedEvents);
      newSet.add(name);
      return { ...prevState, subscribedEvents: newSet };
    }),
  hasSubscription: (name: string) => get().subscribedEvents.has(name),
  setIsAuthenticated: (isAuthenticated: boolean) =>
    set((prevState) => ({ ...prevState, isAuthenticated })),
  clearSubscriptions: () =>
    set((prevState) => ({ ...prevState, subscribedEvents: new Set<string>() })),
}));

export default useSocketStore;
