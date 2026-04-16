import { userService } from "@/features/profile/services/user";
import { IBalance } from "@/types/balance";
import { create } from "zustand";

interface BalanceState {
  balance: IBalance | null;
  isLoading: boolean;
  setBalance: (balance: IBalance | null) => void;
  fetchBalance: () => Promise<void>;
}

const useBalanceStore = create<BalanceState>((set, get) => ({
  balance: null,
  isLoading: true,
  setBalance: (balance) => set({ balance }),
  fetchBalance: async () => {
    if (!get().balance) set({ isLoading: true });
    const res = await userService.getBalance();
    if (res.ok) set({ balance: res.data ?? null, isLoading: false });
    else set({ isLoading: false });
  },
}));

export default useBalanceStore;
