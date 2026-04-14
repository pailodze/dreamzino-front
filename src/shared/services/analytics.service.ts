declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

// State
let currentUserId: string | null = null;

// Get GA client_id from cookie
const getGaClientId = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const { getCookie } = require("cookies-next/client");
    const gaCookie = getCookie("_ga");

    if (gaCookie) {
      // Extract client_id from GA cookie (last two parts: XXXXXXXXXX.XXXXXXXXXX)
      const parts = gaCookie.split(".");
      if (parts.length >= 4) {
        return `${parts[2]}.${parts[3]}`;
      }
    }
  } catch {
    // Ignore cookie access errors
  }

  return null;
};

// Push event to dataLayer for GTM
const pushToDataLayer = (eventName: string, properties?: Record<string, unknown>) => {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    const eventData = {
      event: eventName,
      ...properties,
    };
    window.dataLayer.push(eventData);
  }
};

// Capture event - pushes to dataLayer for GTM
const gtagCapture = (
  eventName: string,
  properties?: Record<string, unknown>
): void => {
  if (typeof window === "undefined") return;

  const enriched = {
    ...properties,
    ...(currentUserId ? { user_id: currentUserId } : {}),
  };

  pushToDataLayer(eventName, enriched);
};

// Identify user - sets user_id in dataLayer
const gtagIdentify = (
  userId: string,
  traits?: Record<string, unknown>
): void => {
  if (typeof window === "undefined") return;

  currentUserId = userId;

  pushToDataLayer("user_identified", {
    user_id: userId,
    ...traits,
  });
};

// Reset user on logout
const gtagReset = (): void => {
  currentUserId = null;

  if (typeof window !== "undefined") {
    pushToDataLayer("user_logout", {});
  }
};

export const gtag = {
  capture: gtagCapture,
  identify: gtagIdentify,
  reset: gtagReset,
  push: pushToDataLayer,
  getClientId: getGaClientId,
};
