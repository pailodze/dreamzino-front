"use client";
import useWalletStore from "@/features/wallet/stores/wallet";
import useAuthStore from "@/store/auth";
import { updateCryptoCurrency } from "@/features/profile/actions";

export const useCryptosSectionHook = () => {
  const { setSelectedCryptoName } = useWalletStore();
  const { fetchUser } = useAuthStore();

  const onClick = (cryptoName: string) => {
    setSelectedCryptoName(cryptoName);
    updateCryptoCurrency(cryptoName).then(() => {
      fetchUser();
    });
  };

  return { onClick };
};
