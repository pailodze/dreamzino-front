import { create } from "zustand/react";

interface ISideMenuStore {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

const useSideMenuStore = create<ISideMenuStore>((set) => ({
  isOpen: true,
  toggle: () => set((prevState) => ({ isOpen: !prevState.isOpen })),
  open: () => set(() => ({ isOpen: true })),
  close: () => set(() => ({ isOpen: false })),
}));

export default useSideMenuStore;
