import useWalletStore from "@/features/wallet/stores/wallet";
import { CryptoNamesEnum } from "@/types/enums/crypto-names";
import FiatWithdrawContent from "@/features/wallet/components/wallet/modules/FiatWithdraw/FiatWithdrawContent/FiatWithdrawContent";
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
