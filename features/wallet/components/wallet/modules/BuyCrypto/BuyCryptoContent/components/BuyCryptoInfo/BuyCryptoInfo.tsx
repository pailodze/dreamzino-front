import BuyCryptoInfoItem from "@/features/wallet/components/wallet/modules/BuyCrypto/BuyCryptoContent/components/BuyCryptoInfo/components/BuyCryptoInfoItem/BuyCryptoInfoItem";
import BuyCryptoCardPaymentInfo
  from "@/features/wallet/components/wallet/modules/BuyCrypto/BuyCryptoContent/components/BuyCryptoInfo/components/BuyCryptoCardPaymentInfo/BuyCryptoCardPaymentInfo";
import {useTranslations} from "next-intl";



const BUY_CRYPTO_ITEMS_CONSTANT = [
  {
    title: "Transaction Fee:",
    value: "5%",
  },
  {
    title: "Processing Time",
    value: "- 10 Min",
  },
  {
    title: "Verification",
    value: "Only First Time",
  },
];

const BuyCryptoInfo = () => {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-4">
      {BUY_CRYPTO_ITEMS_CONSTANT.map((bi) => (
        <BuyCryptoInfoItem title={t(bi.title)} value={t(bi.value)} key={t(bi.title)} />
      ))}
      <BuyCryptoCardPaymentInfo />
    </div>
  );
};

export default BuyCryptoInfo;
