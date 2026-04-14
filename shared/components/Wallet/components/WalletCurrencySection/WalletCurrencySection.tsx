"use client";
import EqualIcon from "@/shared/components/Icons/EqualIcon";
import WalletUsdToCryptoConverterInput from "@/shared/components/Wallet/components/WalletUsdToCryptoConverterInput/WalletUsdToCryptoConverterInput";
import UsdIcon from "@/shared/components/Icons/UsdIcon";
import useWalletStore from "@/shared/stores/wallet.store";
import { useCallback, useEffect, useState } from "react";
import {useTranslations} from "next-intl";
import {toKebabCase} from "@/shared/helpers/to-kebab-case.helper";

const WalletCurrencySection = () => {
  const t = useTranslations();

  const { selectedCryptoName, cryptos, getSelectedCrypto } = useWalletStore();
  const crypto = getSelectedCrypto() ?? cryptos[0];
  const [usdAmountInput, setUsdAmountInput] = useState(100);
  const [cryptoCurrencyAmount, setCryptoCurrencyAmount] = useState<number>();

  const onChange = useCallback(
    (isUsd: boolean, value: string) => {
      if (!crypto) return;

      if (isUsd) {
        setUsdAmountInput(Number(value));
        setCryptoCurrencyAmount(Number(value) / crypto.usdEquivalent);
        return;
      }

      setCryptoCurrencyAmount(Number(value));
      setUsdAmountInput(Number(value) * crypto.usdEquivalent);
    },
    [crypto],
  );

  useEffect(() => {
    onChange(true, String(usdAmountInput));
  }, [crypto, onChange, usdAmountInput]);

  return (
    <div className="py-3 px-4 md:px-10 md:py-3.5  lg:pt-3 lg:p-4 border-t border-stroke-light">
      <div className="flex gap-2 items-center">
        <WalletUsdToCryptoConverterInput
          title={t('common.amountInUsd')}
          icon={<UsdIcon />}
          isUsd={true}
          onChange={onChange}
          value={String(usdAmountInput)}
        />
        <div className="flex flex-col items-center justify-center">
          <div className={"w-full h-6"}></div>
          <EqualIcon width="9" />
        </div>
        <WalletUsdToCryptoConverterInput
          onChange={onChange}
          title={`${t("common.amountIn")} ${selectedCryptoName}`}
          imageSrc={`/icons/crypto/${toKebabCase(selectedCryptoName)}.svg`}
          value={String(cryptoCurrencyAmount)}
          isUsd={false}
        />
      </div>
    </div>
  );
};

export default WalletCurrencySection;
