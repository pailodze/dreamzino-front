"use client";
import useWalletStore from "@/shared/stores/wallet.store";
import useAuthStore from "@/shared/stores/auth.store";
import { updateCryptoCurrency } from "@/shared/actions/user.actions";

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
