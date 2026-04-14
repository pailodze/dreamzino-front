'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from "@/i18n/navigation";
import { BASE_URL as PARENT_ORIGIN } from "@/config/site";
import { GAME_IFRAME_MESSAGES } from "@/config";

export default function GameExitPage() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('Redirecting...');
  const acknowledgedRef = useRef(false);

  useEffect(() => {
    // Check if in iframe
    let isInIframe: boolean;
    try {
      isInIframe = window.self !== window.top;
    } catch {
      // Cross-origin error means we're in an iframe
      isInIframe = true;
    }

    if (!isInIframe) {
      router.replace('/');
      return;
    }

    const message = { action: GAME_IFRAME_MESSAGES.BackToLobby, timestamp: Date.now() };

    // Listen for acknowledgment from parent
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.action === GAME_IFRAME_MESSAGES.BackToLobbyAck) {
        acknowledgedRef.current = true;
        setStatus('Redirecting to lobby...');
      }
    };
    window.addEventListener('message', handleMessage);

    // Send message to parent and window.top
    const sendMessage = () => {
      if (acknowledgedRef.current) return;

      // Try parent with specific origin
      try {
        window.parent.postMessage(message, PARENT_ORIGIN);
      } catch {
        // Ignore errors
      }

      // Try window.top for nested iframes (iOS Safari fix)
      try {
        window.top?.postMessage(message, PARENT_ORIGIN);
      } catch {
        // Ignore cross-origin errors
      }

      // Fallback: wildcard origin (works on iOS Safari when origin mismatch)
      try {
        window.parent.postMessage(message, '*');
        window.top?.postMessage(message, '*');
      } catch {
        // Ignore errors
      }
    };

    // Send immediately
    sendMessage();

    // Retry for iOS Safari (messages can be missed if sent too early)
    const retryIntervals = [100, 300, 600, 1000];
    const timeouts = retryIntervals.map((delay) =>
      setTimeout(sendMessage, delay)
    );

    // Fallback: auto-submit form after delay (only if not acknowledged)
    const fallbackTimeout = setTimeout(() => {
      if (!acknowledgedRef.current) {
        setStatus('Redirecting via fallback...');
        formRef.current?.submit();
      }
    }, 1500);

    return () => {
      window.removeEventListener('message', handleMessage);
      timeouts.forEach(clearTimeout);
      clearTimeout(fallbackTimeout);
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-black text-white">
      <p>{status}</p>
      <form ref={formRef} action={PARENT_ORIGIN} method="get" target="_top">
        <button type="submit" className="text-primary underline">
          Tap here if not redirected
        </button>
      </form>
    </div>
  );
}
