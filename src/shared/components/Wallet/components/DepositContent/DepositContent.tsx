import useWalletStore from "@/shared/stores/wallet.store";
import {CryptoNamesEnum} from "@/shared/types/enums/crypto-names.enum";
import FiatDepositContent from "@/shared/components/Wallet/modules/FiatDeposit/FiatDepositContent/FiatDepositContent";
import CryptoDepositContent from "@/shared/components/Wallet/components/DepositContent/CryptoDepositContent";

const FIAT_CURRENCIES = new Set<string>([CryptoNamesEnum.USD, CryptoNamesEnum.EUR]);

const DepositContent = () => {
    const { selectedCryptoName } = useWalletStore();

    if (FIAT_CURRENCIES.has(selectedCryptoName)) {
        return <FiatDepositContent currency={selectedCryptoName} />;
    }

    return <CryptoDepositContent />;
};

export default DepositContent;
