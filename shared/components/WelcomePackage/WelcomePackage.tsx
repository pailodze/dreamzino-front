import DayPromotionCarousel from "../DayPromotionCarousel/DayPromotionCarousel";
import { IUser } from "@/shared/types/interfaces/user.interface";
import { IDailyWagerProgress } from "@/shared/types/interfaces/daily-wager-progress.interface";
import { getTranslations } from "next-intl/server";

interface Props {
    dailyWagerProgress: IDailyWagerProgress[];
    user: IUser;
}

export const WelcomePackage = async ({dailyWagerProgress, user}: Props) => {
  const t = await getTranslations('welcomePack');
  return (
    <div className="flex flex-col gap-4 md:gap-[24px]">
      <div className="flex flex-col items-center gap-1">
        <h2 className="font-gilroy text-center font-extrabold text-[24px] leading-[28px] md:text-[32px] md:leading-[36px] text-[#F9F9F9]">
          {t('starterPackTitle')}
          <br />
          <span className="text-primary">{t('fiveDaysFreespins')}</span>
        </h2>
        <span className="font-gilroy font-semibold text-[14px] leading-[16px] md:text-[14px] md:leading-[18px] text-[#ffffffcc]">{t('strongestStart')}</span>
      </div>
      <DayPromotionCarousel dailyWagerProgress={dailyWagerProgress} user={user} />
    </div>
  );
};