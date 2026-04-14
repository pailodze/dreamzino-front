import { IBalance } from "@/shared/types/interfaces/balance.interface";
import { ICryptoNetworks } from "@/shared/types/interfaces/crypto-networks.interface";
import { create } from "zustand/react";
import { WalletTabEnum } from "@/shared/components/Wallet/types/enums/wallet-tab.enum";

export type UserCryptoNetwork = { address: string; destinationTag?: string };
export type UserCryptoNetworkMap = Map<string, UserCryptoNetwork>;

interface WalletStore {
  balances: IBalance[];
  cryptos: Omit<IBalance, "balance">[];
  cryptoNetworks: ICryptoNetworks[];
  setCryptos: (cryptos: Omit<IBalance, "balance">[]) => void;
  setCryptoNetworks: (cryptoNetworks: ICryptoNetworks[]) => void;
  setBalances: (balance: IBalance[]) => void;
  selectedCryptoName: string;
  selectedCryptoNetworkName: string;
  setSelectedCryptoName: (selectedCryptoName: string) => void;
  setSelectedCryptoNetworkName: (selectedCryptoName: string) => void;
  getUserNetworkCryptosMap: () => UserCryptoNetworkMap;
  getUserCryptoNetworksMap: () => Map<string, ICryptoNetworks[]>;
  getSelectedNetwork: () => ICryptoNetworks | undefined;
  getSelectedCrypto: () => Omit<IBalance, "balance"> | undefined;
  getBalanceBasedOnCryptoName: (cryptoName: string) => IBalance | undefined;
}

const useWalletStore = create<WalletStore>((set, get) => ({
  balances: [],
  cryptos: [],
  cryptoNetworks: [],
  userNetworks: [],
  destinationTag: "",
  setCryptos: (cryptos: Omit<IBalance, "balance">[]) =>
    set((prevState) => ({
      ...prevState,
      cryptos: cryptos,
    })),
  setCryptoNetworks: (cryptoNetworks: ICryptoNetworks[]) =>
    set((prevState) => ({
      ...prevState,
      cryptoNetworks,
    })),
  setBalances: (balances: IBalance[]) =>
    set((prevState) => ({
      ...prevState,
      balances,
    })),
  selectedCryptoName: "",
  selectedCryptoNetworkName: "",
  setSelectedCryptoName: (selectedCryptoName: string) =>
    set((prevState) => ({ ...prevState, selectedCryptoName })),
  setSelectedCryptoNetworkName: (selectedCryptoNetworkName: string) =>
    set((prevState) => ({
      ...prevState,
      selectedCryptoNetworkName,
    })),
  getUserNetworkCryptosMap: () => {
    const balances = get().balances;
    const userCryptoNetworksMap = new Map<string, UserCryptoNetwork>();
    for (const balance of balances) {
      for (const network of balance.cryptoNetworks) {
        userCryptoNetworksMap.set(network.name, {
          address: network.address,
          destinationTag: network?.tag,
        });
      }
    }
    return userCryptoNetworksMap;
  },
  getSelectedNetwork: () => {
    return get().cryptoNetworks.find(
      (cryptoNetwork) => cryptoNetwork.name === get().selectedCryptoNetworkName,
    )!;
  },
  getSelectedCrypto: () => {
    return get().cryptos.find(
      (crypto) => crypto.name === get().selectedCryptoName,
    )!;
  },
  getBalanceBasedOnCryptoName: (cryptoName: string) => {
    return get().balances.find((balance) => balance.name === cryptoName);
  },
  getUserCryptoNetworksMap: () => {
    const balances = get().balances;
    const userCryptoNetworksMap = new Map();
    for (const balance of balances) {
      userCryptoNetworksMap.set(balance.name, balance.cryptoNetworks);
    }
    return userCryptoNetworksMap;
  },
}));

export default useWalletStore;
