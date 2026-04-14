import { create } from "zustand/react";
import { RefObject } from "react";

type StepContainerRefType = RefObject<HTMLDivElement | null>;

interface PwaStore {
  beforeInstallPrompt: Event | null;
  setBeforeInstallPrompt: (e: Event) => void;
  stepsContainerRef: StepContainerRefType | null;
  setStepsContainerRef: (ref: StepContainerRefType) => void;
}

const usePwaStore = create<PwaStore>((set) => ({
  beforeInstallPrompt: null,
  setBeforeInstallPrompt: (e: Event) =>
    set((prevState) => ({ ...prevState, beforeInstallPrompt: e })),
  stepsContainerRef: null,
  setStepsContainerRef: (ref: StepContainerRefType) =>
    set((prevState) => ({
      ...prevState,
      stepsContainerRef: ref,
    })),
}));

export default usePwaStore;
