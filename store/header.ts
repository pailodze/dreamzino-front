import { create } from "zustand/react";

interface HeaderStore {
  isScrolled: boolean;
  setIsScrolled: (isScrolled: boolean) => void;
}

const useHeaderStore = create<HeaderStore>((set) => ({
  isScrolled: false,
  setIsScrolled: (isScrolled: boolean) => set({ isScrolled }),
}));

export default useHeaderStore;