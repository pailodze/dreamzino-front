"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import type { IMission } from "@/types/mission";
import CrownIcon from "@/components/ui/icons/CrownIcon";
import ChevronRight from "@/components/ui/icons/ChevronRight";
import MissionCard from "./MissionCard";

interface Props {
  missions: IMission[];
}

const MissionsSection: FC<Props> = ({ missions }) => {
  const t = useTranslations("activities.missions");

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CrownIcon size={18} className="md:hidden" />
          <CrownIcon size={22} className="hidden md:inline-flex" />
          <h3 className="font-alexandria font-semibold text-[18px] leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]">
            {t("title")}
          </h3>
        </div>
        <button
          type="button"
          className="flex h-[30px] items-center gap-1 rounded-[20px] bg-card-mid px-2.5 font-montserrat text-[10px] font-semibold text-white transition-colors hover:bg-card-light md:h-8 md:px-3 md:text-[12.8px]"
        >
          {t("viewAll")}
          <ChevronRight width="16" height="16" />
        </button>
      </div>
      <div className="flex flex-col gap-4 md:flex-row md:gap-[22px] md:overflow-x-auto">
        {missions.map((mission) => (
          <div key={mission.id} className="md:w-[409px] md:flex-shrink-0">
            <MissionCard mission={mission} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionsSection;
