"use client";

import { IData } from "@/shared/types/interfaces/data.interface";
import { ILevel } from "@/shared/types/interfaces/level.interface";
import { useTranslations } from "next-intl";

interface VipInfoProps {
  levels: IData<ILevel[]>;
  isLoggedIn?: boolean;
}

export default function VipInfo({ levels, isLoggedIn = true }: VipInfoProps) {
  const t = useTranslations('vipClub');
  return (
    <div className={`flex gap-4 w-full h-full px-4 md:px-0 ${isLoggedIn ? 'flex-col' : 'flex-col md:flex-row'}`}>
      {/* What is MYBC Legends Card */}
      <div className="backdrop-blur-[100px] bg-elevation flex flex-col p-5 rounded-2xl w-full flex-1">
        <div className="backdrop-blur-[75px] border-0 border-[rgba(255,255,255,0.18)] border-solid flex flex-col gap-2 rounded-2xl w-full">
          <div className="flex flex-col w-full">
            <p className="font-gilroy font-bold text-xl leading-normal text-white uppercase">
              {t('whatIsLegends')}
            </p>
          </div>
          <div className="bg-[#100c1c] flex flex-col p-4 rounded-lg w-full">
            <p className="font-gilroy font-medium text-sm leading-5 text-white w-full capitalize">
              {t('legendsDescription')}
            </p>
          </div>
        </div>
      </div>

      {/* How It Works Card */}
      <div className="backdrop-blur-[100px] bg-elevation flex flex-col p-5 rounded-2xl w-full flex-1">
        <div className="backdrop-blur-[75px] border-0 border-[rgba(255,255,255,0.18)] border-solid flex flex-col gap-2 rounded-2xl w-full">
          <div className="flex flex-col w-full">
            <p className="font-gilroy font-bold text-xl leading-normal text-white uppercase">
              {t('howItWorks')}
            </p>
          </div>
          <div className="bg-[#100c1c] flex flex-col gap-2 p-4 rounded-lg w-full">
            <p className="font-gilroy font-medium text-sm leading-5 text-[rgba(255,255,255,0.9)] w-full capitalize">
              {t('howItWorksDescription')}
            </p>
            <div className="font-gilroy font-medium text-sm leading-5 text-[rgba(255,255,255,0.9)] w-full capitalize">
              <p className="mb-0">{t('rules')}</p>
              <p className="mb-0">• {t('rule1')}</p>
              <p className="mb-0">• {t('rule2')}</p>
              <p className="mb-0">• {t('rule3')}</p>
              <p className="mb-0">• {t('rule4')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
