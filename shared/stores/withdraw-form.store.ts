import { create } from "zustand";

interface WithdrawFormState {
  address: string;
  amount: number;
  tag: string;
  cryptoName: string;
  networkName: string;

  setAddress: (address: string) => void;
  setAmount: (amount: number) => void;
  setTag: (tag: string) => void;
  setCryptoName: (cryptoName: string) => void;
  setNetworkName: (networkName: string) => void;
  setFormValues: (values: { address?: string; amount?: number; tag?: string; cryptoName?: string; networkName?: string }) => void;
  resetForm: () => void;
}

const useWithdrawFormStore = create<WithdrawFormState>((set) => ({
  address: "",
  amount: 0,
  tag: "",
  cryptoName: "",
  networkName: "",

  setAddress: (address) => set({ address }),
  setAmount: (amount) => set({ amount }),
  setTag: (tag) => set({ tag }),
  setCryptoName: (cryptoName) => set({ cryptoName }),
  setNetworkName: (networkName) => set({ networkName }),
  setFormValues: (values) => set((state) => ({
    address: values.address ?? state.address,
    amount: values.amount ?? state.amount,
    tag: values.tag ?? state.tag,
    cryptoName: values.cryptoName ?? state.cryptoName,
    networkName: values.networkName ?? state.networkName,
  })),
  resetForm: () => set({ address: "", amount: 0, tag: "", cryptoName: "", networkName: "" }),
}));

export default useWithdrawFormStore;
