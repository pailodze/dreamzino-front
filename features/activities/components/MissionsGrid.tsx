"use client";

import { FC, useMemo, useState } from "react";
import { MissionCategoryEnum, type IMission, type MissionCategory } from "@/types/mission";
import MissionCategoryFilter from "./MissionCategoryFilter";
import MissionCard from "./MissionCard";

interface Props {
  missions: IMission[];
  onMore?: (mission: IMission) => void;
}

const MissionsGrid: FC<Props> = ({ missions, onMore }) => {
  const [activeCategory, setActiveCategory] = useState<MissionCategory>(MissionCategoryEnum.Overview);

  const filteredMissions = useMemo(() => {
    if (activeCategory === MissionCategoryEnum.Overview) return missions;
    return missions.filter((m) => m.status === activeCategory);
  }, [missions, activeCategory]);

  return (
    <div className="flex flex-col gap-4 md:gap-7">
      <MissionCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-[22px]">
        {filteredMissions.map((mission) => (
          <MissionCard key={mission.id} mission={mission} onMore={onMore} />
        ))}
      </div>
    </div>
  );
};

export default MissionsGrid;
