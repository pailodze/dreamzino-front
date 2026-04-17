"use client";

import { FC, useRef } from "react";
import { useTranslations } from "next-intl";
import type { IMission } from "@/types/mission";
import ActivitiesSectionHeader from "./ActivitiesSectionHeader";
import MissionCard from "./MissionCard";

interface Props {
  missions: IMission[];
}

const MissionsSection: FC<Props> = ({ missions }) => {
  const t = useTranslations("activities.missions");
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px]">
      <ActivitiesSectionHeader
        title={t("title")}
        actionLabel={t("viewAll")}
        count={missions.length}
        scrollRef={scrollRef}
      />
      <div
        ref={scrollRef}
        className="flex flex-col gap-4 md:flex-row md:gap-[22px] md:overflow-x-auto md:scrollbar-hide"
      >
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
