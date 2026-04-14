import useWalletStore from "@/features/wallet/stores/wallet";
import {CryptoNamesEnum} from "@/types/enums/crypto-names";
import FiatDepositContent from "@/features/wallet/components/wallet/modules/FiatDeposit/FiatDepositContent/FiatDepositContent";
import CryptoDepositContent from "@/features/wallet/components/wallet/components/DepositContent/CryptoDepositContent";

const FIAT_CURRENCIES = new Set<string>([CryptoNamesEnum.USD, CryptoNamesEnum.EUR]);

const DepositContent = () => {
    const { selectedCryptoName } = useWalletStore();

    if (FIAT_CURRENCIES.has(selectedCryptoName)) {
        return <FiatDepositContent currency={selectedCryptoName} />;
    }

    return <CryptoDepositContent />;
};

export default DepositContent;
