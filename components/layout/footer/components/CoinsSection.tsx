"use client";

import Image from "next/image";
import { useCryptoCurrencies } from "@/features/wallet/hooks/use-crypto-currencies/use-crypto-currencies.hook";
import { useTranslations } from "next-intl";

const CoinsSection = () => {
  const { cryptoIcons } = useCryptoCurrencies();
  const t = useTranslations('footer');

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-center gap-2 md:pb-5 md:border-b md:border-b-[#FFFFFF14]">
      <span className="font-gilroy font-bold text-[14px] leading-[16px] text-[#F9F9F9]">
        {t('supportedCoins')}
      </span>
      <div className="w-full md:w-auto px-4 sm:px-6 md:px-0 h-[64px] sm:h-[74px] md:h-auto bg-elevation-dark md:bg-transparent rounded-[12px] md:rounded-none relative overflow-hidden md:overflow-visible">
        <div className="absolute top-0 -right-[100px] w-[130px] h-full md:hidden" style={{
          background: 'linear-gradient(270deg, #151515 60.96%, rgba(21, 21, 21, 0.8) 85.27%, rgba(21, 21, 21, 0) 100%)'
        }}></div>
        <div className="flex items-center gap-3.5 h-full overflow-x-auto scrollbar-hide md:overflow-visible md:flex-wrap">
          {cryptoIcons.map((crypto) => (
            <Image
              key={crypto.name}
              src={crypto.iconSrc}
              alt={crypto.name}
              width={30}
              height={30}
              className="w-[30px] h-[30px] flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoinsSection;
