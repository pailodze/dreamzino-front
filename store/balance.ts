import { create } from "zustand";
import { IBalance } from "@/types/balance";
import { baseFetch } from "@/lib/base-fetch";

interface BalanceState {
  balances: IBalance[];
  isLoading: boolean;
  setBalances: (balances: IBalance[]) => void;
  fetchBalances: () => Promise<void>;
}

const useBalanceStore = create<BalanceState>((set, get) => ({
  balances: [],
  isLoading: true,
  setBalances: (balances) => set({ balances }),
  fetchBalances: async () => {
    if (get().balances.length === 0) {
      set({ isLoading: true });
    }
    const res = await baseFetch<IBalance[]>("user/balances");
    if (res.ok) {
      set({ balances: res.data ?? [], isLoading: false });
    } else {
      set({ isLoading: false });
    }
  },
}));

export default useBalanceStore;
