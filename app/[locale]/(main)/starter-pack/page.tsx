import React from "react";
import { getTranslations } from "next-intl/server";

import DayPromotionCard from "@/features/promotions/components/day-promotion-card/DayPromotionCardTwo";
import { userService } from "@/features/profile/services/user";
import WelcomePackRules from "@/app/[locale]/(main)/starter-pack/components/WelcomePackRules/WelcomePackRules";
import HowItWorks from "@/app/[locale]/(main)/starter-pack/components/HowItWorks/HowItWorks";
import { WagerProgressEnum } from "@/features/promotions/components/day-promotion-card/types/enums/wager-progress.enum";
import WelcomePackFaq from "@/app/[locale]/(main)/starter-pack/components/WelcomePackFaq/WelcomePackFaq";
import { dailyWagerProgressService } from "@/features/profile/services/daily-wager-progress";
import DayPromotionCarousel from "@/features/promotions/components/day-promotion-carousel/DayPromotionCarousel";

const WelcomePage = async () => {
  const [user, dailyWagerProgress, t] = await Promise.all([
    userService.getMe(),
    dailyWagerProgressService.getDailyWagerProgress(),
    getTranslations('starterPack'),
  ]);

  const WELCOME_PACK_RULES = [
    t('rule1'),
    t('rule2'),
    t('rule3'),
    t('rule4'),
    t('rule9'),
    t('rule10'),
    t('rule11'),
    t('rule12'),
    t('rule13'),
    t('rule14'),
  ];

  return (
    <div className="flex items-center justify-center pt-[44px] md:pt-[88px] px-4 md:px-5">
      <div className="max-w-content w-full flex flex-col items-center md:items-start gap-5 md:gap-8">
        <div className="flex flex-col items-center md:items-start gap-2 max-w-[303px] md:max-w-[596px]">
          <h1 className="font-gilroy text-center md:text-start font-extrabold text-[28px] leading-[32px] md:text-[48px] md:leading-[60px] text-[#F9F9F9]">
            <span className="md:uppercase">{t('title')}</span>
            <br />
            <span className="text-primary font-black md:uppercase">{t('fiveDaysFreespins')}</span>
          </h1>
        </div>
        <div className="flex flex-col w-full gap-5 md:gap-2">
          <DayPromotionCarousel dailyWagerProgress={dailyWagerProgress.data} user={user.data} />
          <div className="flex flex-col justfy-start items-start gap-3 w-full">
            <div className="flex flex-col lg:flex-row items-start gap-3 w-full">
              <HowItWorks />
              <WelcomePackRules
                className="flex-shrink-0 flex-1  w-full"
                heading={t('rules')}
                subtitle={<>{t('followConditionsToWin').split(t('conditions'))[0]}<span className="text-primary">{t('conditions')}</span>{t('followConditionsToWin').split(t('conditions'))[1]}</>}
                rules={WELCOME_PACK_RULES}
              />
            </div>
            <div className="flex items-center gap-3 w-full">
              <div className="max-w-[636px] w-full">
                {/* <WelcomePackFaq /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
