'use client';

import { IDailyWagerProgress } from "@/types/daily-wager-progress";
import DayPromotionCardTwo from "@/features/promotions/components/day-promotion-card/DayPromotionCardTwo";
import { WagerProgressEnum } from "@/features/promotions/components/day-promotion-card/types/enums/wager-progress.enum";
import { IUser } from "@/types/user";
import DayPromotionCard from "@/features/promotions/components/day-promotion-card";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";

interface Props {
    dailyWagerProgress: IDailyWagerProgress[];
    user: IUser;
}


const DayPromotionCarousel = ({dailyWagerProgress, user}: Props) => {
    const t = useTranslations('dayPromotion');
    const [currentTime, setCurrentTime] = useState<number | null>(null);

    useEffect(() => {
        setCurrentTime(Date.now());
    }, []);

    const loggedIn = dailyWagerProgress?.map((item, index) => {
        const previousDay = index > 0 ? dailyWagerProgress[index - 1] : null;
        const shouldCompletePreviousDay =
            item.dayNumber !== 1 &&
            (previousDay?.status === WagerProgressEnum.NotStarted || previousDay?.status === WagerProgressEnum.InProgress);

        // Check if waiting for previous day to expire (previous day completed but timer still running)
        const isPreviousDayCompleted = previousDay?.status === WagerProgressEnum.Completed;
        const isPreviousDayNotExpired = currentTime !== null && previousDay?.expiresAt && new Date(previousDay.expiresAt).getTime() > currentTime;
        const isWaitingForReset = !!(isPreviousDayCompleted && isPreviousDayNotExpired);

        const isCurrentDay = item.status === WagerProgressEnum.NotStarted && !shouldCompletePreviousDay && !isWaitingForReset;

        // When waiting for reset, use previous day's expiresAt for countdown
        const countdownExpiresAt = isWaitingForReset ? previousDay?.expiresAt : item.expiresAt;

        return (
            <DayPromotionCardTwo
                key={item.dayNumber}
                dayText={`${t('day')} ${item.dayNumber}`}
                wagerText={`${t('wager')} 10x`}
                imageSrc={`/images/starter-pack/day-${index + 1}.png`}
                isAuthorized={!!user}
                freeSpinCount={item?.freeSpinRewardAmount ?? 0}
                freeSpinPercentage={item?.freeSpinPercentage ?? 0}
                wagerMultiplier={item?.wagerMultiplier ?? 0}
                depositAmountInUsd={item?.depositAmountInUsd ?? 0}
                wagerProgress={shouldCompletePreviousDay ? WagerProgressEnum.CompletePreviousDay : item.status}
                progressValue={item.userWagerProgress?.wagerPercentage ?? 0}
                expiresAt={countdownExpiresAt}
                targetUsd={item.userWagerProgress?.targetWagerInUsd ?? 0}
                wageredInUsd={item.userWagerProgress?.wageredInUsd ?? 0}
                isCurrentDay={isCurrentDay}
                isWaitingForReset={isWaitingForReset}
            />
        );
    });


    const loggedOut = [1, 2, 3, 4, 5].map((day) => {
        // Day 1: 100%, Day 2: 125%, Day 3: 150%, Day 4: 175%, Day 5: 200%
        const percentage = 100 + (day - 1) * 25;
        return (
            <DayPromotionCard
                key={day}
                dayText={`${t('day')} ${day}`}
                depositRange={t('depositRange')}
                wagerText="10x"
                percentage={percentage}
                imageSrc={`/images/starter-pack/day-${day}.png`}
                enabled={day === 1}
            />
        );
    })

    
    return (
        <div className="flex items-center gap-2  overflow-y-auto max-w-full scrollbar-hide w-full">
            {user ? loggedIn : loggedOut}
        </div>
    )
}

export default DayPromotionCarousel;