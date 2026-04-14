import { create } from "zustand";
import { STORAGE_KEYS } from "@/config";

export enum OnboardingStepId {
  KYC = "kyc",
  EMAIL = "email",
  PHONE = "phone",
  TELEGRAM = "telegram",
  FIRST_DEPOSIT = "first_deposit",
}

// Maps backend event types to frontend step IDs
export const EVENT_TYPE_TO_STEP_ID: Record<string, OnboardingStepId> = {
  KYC_APPROVED: OnboardingStepId.KYC,
  EMAIL_VERIFIED: OnboardingStepId.EMAIL,
  PHONE_VERIFIED: OnboardingStepId.PHONE,
  TELEGRAM_LINKED: OnboardingStepId.TELEGRAM,
  FIRST_DEPOSIT: OnboardingStepId.FIRST_DEPOSIT,
};

interface OnboardingState {
  isOnboardingActive: boolean;
  journeyEnabled: boolean | null; // null = not loaded yet, true/false = API result
  completedSteps: Set<OnboardingStepId>;
  setIsOnboardingActive: (active: boolean) => void;
  setJourneyEnabled: (enabled: boolean) => void;
  markStepCompleted: (step: OnboardingStepId) => void;
  initCompletedSteps: (steps: OnboardingStepId[]) => void;
  dismissOnboarding: () => void;
  isOnboardingDismissed: () => boolean;
}

const useOnboardingStore = create<OnboardingState>((set) => ({
  isOnboardingActive: false,
  journeyEnabled: null,
  completedSteps: new Set<OnboardingStepId>(),
  setIsOnboardingActive: (active) => set({ isOnboardingActive: active }),
  setJourneyEnabled: (enabled) => set({ journeyEnabled: enabled }),
  markStepCompleted: (step) =>
    set((state) => ({
      completedSteps: new Set([...state.completedSteps, step]),
    })),
  initCompletedSteps: (steps) =>
    set({ completedSteps: new Set(steps) }),
  dismissOnboarding: () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.OnboardingDismissed, "true");
    }
    set({ isOnboardingActive: false });
  },
  isOnboardingDismissed: () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEYS.OnboardingDismissed) === "true";
    }
    return false;
  },
}));

export default useOnboardingStore;
