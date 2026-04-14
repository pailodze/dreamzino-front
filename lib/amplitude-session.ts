import * as sessionReplay from '@amplitude/session-replay-browser';
import { STORAGE_KEYS } from '@/config';

let initialized = false;

export const getDeviceId = (): string => {
  if (typeof window === 'undefined') return '';

  let deviceId = localStorage.getItem(STORAGE_KEYS.AmplitudeDeviceId);
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEYS.AmplitudeDeviceId, deviceId);
  }
  return deviceId;
};

export const initAmplitudeSession = async ({
  userId,
  sampleRate = 0.05,
}: {
  userId?: string | number | null;
  sampleRate?: number;
} = {}) => {
  if (typeof window === 'undefined') return;

  const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  if (!apiKey) return;

  const deviceId = getDeviceId();
  const sessionId = Date.now();

  if (!initialized) {
    try {
      await sessionReplay.init(apiKey, {
        deviceId,
        sessionId,
        sampleRate,
      }).promise;
      initialized = true;
    } catch {
      // Silent fail — session replay is non-critical
    }
  } else if (userId) {
    await sessionReplay.setSessionId(sessionId).promise;
  }

  if (typeof window !== 'undefined') {
    (window as unknown as { __AMPLITUDE_DEVICE_ID: string }).__AMPLITUDE_DEVICE_ID = deviceId;
  }
};

export const getAmplitudeDeviceId = (): string | undefined => {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { __AMPLITUDE_DEVICE_ID?: string }).__AMPLITUDE_DEVICE_ID;
};

export { sessionReplay };
