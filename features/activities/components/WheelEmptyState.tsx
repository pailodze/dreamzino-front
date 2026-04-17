"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";

const WheelEmptyState: FC = () => {
  const t = useTranslations("activities.wheel");

  return (
    <div
      className="rounded-[26px] border border-secondary-stroke bg-card p-7"
      style={{
        boxShadow: "inset 0px 0px 17.1px rgba(0, 0, 0, 0.44)",
      }}
    >
      <div className="flex flex-col gap-3">
        <h4 className="font-alexandria text-[18px] font-semibold leading-[1.5em] text-white">
          {t("emptyTitle")}
        </h4>
        <p className="font-alexandria text-[16px] font-medium leading-[1.5em] text-text-secondary">
          {t("emptyDescription")}
        </p>
      </div>
    </div>
  );
};

export default WheelEmptyState;
