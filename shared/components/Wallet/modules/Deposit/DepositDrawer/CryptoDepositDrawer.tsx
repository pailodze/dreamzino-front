import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import ContentDrawer from "@/shared/components/Wallet/WalletDrawer/components/ContentDrawer/ContentDrawer";
import NetworkDropdown from "@/shared/components/Wallet/components/NetworkDropdown/NetworkDropdown";
import QrCode from "@/shared/components/Wallet/modules/Deposit/QrCode/QrCode";
import WalletWarningSection from "@/shared/components/Wallet/components/WalletWarningSection/WalletWarningSection";
import { WALLET_WARNING_CONSTANT } from "@/shared/components/Wallet/constants/wallet-warning.constant";
import DepositAddressInput from "@/shared/components/Wallet/modules/Deposit/DepositAddressInput/DepositAddressInput";
import WalletCurrencySection from "@/shared/components/Wallet/components/WalletCurrencySection/WalletCurrencySection";
import DepositBonuses from "@/shared/components/Wallet/components/DepositBonuses/DepositBonuses";
import {
  useLazyCryptoAddressGenerationHook
} from "@/shared/components/Wallet/hooks/use-wallet-hook/use-lazy-crypto-address-generation-hook";
import {useTranslations} from "use-intl";
import useWalletStore from "@/shared/stores/wallet.store";
import InputWithCopyButton from "@/shared/components/Wallet/components/InputWithCopyButton/InputWithCopyButton";
import {CryptoNamesEnum} from "@/shared/types/enums/crypto-names.enum";
import {
  WALLET_DESTINATION_TAG_WARNING_CONSTANT
} from "@/shared/components/Wallet/constants/wallet-destination-tag-warning.constant";

const CryptoDepositDrawer: FC<IDialogProps> = (props) => {
  const t = useTranslations();
  useLazyCryptoAddressGenerationHook();
  const {
    selectedCryptoName,
    getSelectedNetwork,
    getUserNetworkCryptosMap,
    selectedCryptoNetworkName
  } = useWalletStore();
  const { destinationTag } = getUserNetworkCryptosMap().get(
    selectedCryptoNetworkName,
  ) ?? { address: "Can not retrieve address" };

  const isRippleSelected = selectedCryptoName === CryptoNamesEnum.Ripple;

  return (
    <ContentDrawer
      classNames={{ body: "!p-0" }}
      id={props.id}
      isOpen={props.isOpen}
    >
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 md:gap-10 py-6 px-4 md:px-10">
          <div className="flex flex-col items-center gap-8 md:gap-10">
            <NetworkDropdown />
            <QrCode />
            <div className="flex flex-col gap-4 md:gap-6">
              <DepositAddressInput />
              {isRippleSelected &&
                getSelectedNetwork() &&
                destinationTag && (
                  <InputWithCopyButton
                    value={destinationTag}
                    label={`${t("Destination Tag")}`}
                  />
                )}
              <WalletWarningSection
                  title={
                      isRippleSelected
                          ? WALLET_DESTINATION_TAG_WARNING_CONSTANT.title
                          : WALLET_WARNING_CONSTANT.title
                  }
                  description={
                      isRippleSelected
                          ? WALLET_DESTINATION_TAG_WARNING_CONSTANT.description
                          : WALLET_WARNING_CONSTANT.description
                  }
              />
            </div>
          </div>
          <DepositBonuses />
        </div>
        <WalletCurrencySection />
      </div>
    </ContentDrawer>
  );
};

export default CryptoDepositDrawer;
