import useWalletStore from "@/shared/stores/wallet.store";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";
import FiatWithdrawContent from "@/shared/components/Wallet/modules/FiatWithdraw/FiatWithdrawContent/FiatWithdrawContent";
import CryptoWithdrawContent from "./CryptoWithdrawContent";

const FIAT_CURRENCIES = new Set<string>([CryptoNamesEnum.USD, CryptoNamesEnum.EUR]);

const WithdrawContent = () => {
  const { selectedCryptoName } = useWalletStore();

  if (FIAT_CURRENCIES.has(selectedCryptoName)) {
    return <FiatWithdrawContent currency={selectedCryptoName} />;
  }

  return <CryptoWithdrawContent />;
};

export default WithdrawContent;
