"use client";

import { FC } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { IMission } from "@/types/mission";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  mission: IMission;
  onMore?: (mission: IMission) => void;
}

const MissionCard: FC<Props> = ({ mission, onMore }) => {
  const t = useTranslations("activities.missions");
  const isCompleted = mission.status === "completed";
  const hasFractionalProgress =
    mission.progressCurrent != null && mission.progressTotal != null;
  const hasPercentProgress = typeof mission.progress === "number";
  const hasProgress = hasFractionalProgress || hasPercentProgress;

  const progressPercent = hasFractionalProgress
    ? (mission.progressCurrent! / mission.progressTotal!) * 100
    : mission.progress ?? 0;

  const progressLabel = hasFractionalProgress
    ? `${mission.progressCurrent}/${mission.progressTotal}`
    : `${mission.progress}%`;

  const rewardLabel =
    mission.rewardLabel === "totalReward" ? t("totalReward") : t("reward");

  return (
    <div className="relative h-[153px] w-full flex-shrink-0 overflow-hidden rounded-2xl bg-white md:h-[180px] md:w-[409px] md:rounded-[22px]">
      {/* Background image */}
      <Image src={mission.bgImage} alt="" fill className="object-cover" />

      {/* Dark vignette ellipse */}
      <div
        className="pointer-events-none absolute"
        style={{
          right: 0, top: 25, width: 201, height: 175,
          background: "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 1) 37%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Object/character image */}
      <Image
        src={mission.objectImage}
        alt=""
        width={mission.objectPosition.width}
        height={mission.objectPosition.height}
        className="pointer-events-none absolute object-contain"
        style={{
          left: `${(mission.objectPosition.x / 409) * 100}%`,
          top: `${(mission.objectPosition.y / 180) * 100}%`,
          width: `${(mission.objectPosition.width / 409) * 100}%`,
          height: "auto",
        }}
      />

      {/* Left radial gradient overlay */}
      <div
        className="absolute left-0 top-0 h-full w-[246px] rounded-l-2xl md:w-[282px] md:rounded-l-[22px]"
        style={{
          background: "radial-gradient(circle at 29% 35%, rgba(21, 24, 34, 1) 52%, rgba(21, 24, 34, 0) 67%)",
        }}
      />

      {/* Content */}
      <div
        className="absolute left-0 top-0 z-10 flex h-full w-[246px] flex-col justify-between md:w-[282px]"
        style={{ padding: hasProgress || isCompleted ? 16 : "16px 0px 16px 16px" }}
      >
        <div className="flex flex-1 flex-col justify-between">
          {/* Title + Reward group */}
          <div className="flex max-w-[201px] flex-col justify-center gap-1 md:max-w-[258px] md:gap-2">
            <h3
              className="font-alexandria text-[16px] font-semibold leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]"
              style={{ textShadow: "0px 1px 0px rgba(0, 0, 0, 0.5)" }}
            >
              {mission.title}
            </h3>
            <div className="flex items-center gap-3">
              <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-secondary">
                {rewardLabel}
              </span>
              <div className="flex items-center gap-1.5">
                <Image
                  src="/images/activities/crown-reward-19d67c.png"
                  alt=""
                  width={16}
                  height={16}
                />
                <span className="font-montserrat text-[14px] font-semibold leading-[1.5em] text-white md:font-alexandria md:text-[16px] md:font-medium">
                  {mission.reward}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          {isCompleted ? (
            <div className="flex items-center gap-2 self-stretch">
              {/* Completed badge */}
              <div className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="7" cy="7" r="7" fill="#2BFF7C" fillOpacity="0.2"/>
                  <path d="M4 7L6.5 9.5L10 4.5" stroke="#2BFF7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-[#2BFF7C]">
                  {t("completed")}
                </span>
              </div>
              {/* Date */}
              {mission.completedDate && (
                <span className="font-montserrat text-[10px] font-semibold leading-[1.6em] text-secondary">
                  {mission.completedDate}
                </span>
              )}
            </div>
          ) : hasProgress ? (
            <div className="flex items-center gap-2 self-stretch">
              {/* Progress indicator */}
              <div
                className="flex flex-1 items-center gap-3 rounded-xl border border-secondary-stroke p-2 md:rounded-2xl md:px-2 md:py-3"
                style={{ backgroundColor: "rgba(148, 155, 187, 0.1)" }}
              >
                {/* Desktop: circular progress */}
                <svg width="36" height="36" viewBox="0 0 36 36" className="hidden flex-shrink-0 md:block">
                  <circle cx="18" cy="18" r="14" fill="#151822" stroke="rgba(198, 208, 255, 0.1)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="2" opacity="0.3" />
                  <circle
                    cx="18" cy="18" r="14" fill="none" stroke="#4666FF" strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${(progressPercent / 100) * 87.96} 87.96`}
                    transform="rotate(-90 18 18)"
                    style={{ filter: "drop-shadow(0px 0px 4px rgba(70, 102, 255, 0.6))" }}
                  />
                  <text x="18" y="19" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="8" fontFamily="Montserrat" fontWeight="600">
                    {progressLabel}
                  </text>
                </svg>

                {/* Mobile: linear progress bar */}
                <div className="flex w-full flex-col gap-1 md:hidden">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-card">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${progressPercent}%`,
                        boxShadow: "inset 0px 2px 6.6px rgba(160, 176, 255, 0.88), inset 0px -4px 6px rgba(41, 57, 136, 0.53)",
                      }}
                    />
                  </div>
                </div>
              </div>
              <Button
                variant={ButtonVariantEnum.Ghost}
                size={ButtonSizeEnum.Small}
                onClick={() => onMore?.(mission)}
                className="!px-3 md:!px-4"
              >
                {t("more")}
              </Button>
            </div>
          ) : (
            <Button
              variant={ButtonVariantEnum.Ghost}
              size={ButtonSizeEnum.Small}
              onClick={() => onMore?.(mission)}
              className="!w-fit !px-3 md:!px-4"
            >
              {t("more")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MissionCard;
