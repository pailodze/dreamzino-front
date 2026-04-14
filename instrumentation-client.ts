import { initAmplitudeSession } from "@/lib/amplitude-session";

// Initialize Amplitude session recording (events handled by backend via HTTP API)
initAmplitudeSession({
  userId: null, // Will be updated when user logs in
});
