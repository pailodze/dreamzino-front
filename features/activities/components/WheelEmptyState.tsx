"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import EmptyStateCard from "@/components/ui/empty-state-card/EmptyStateCard";

const WheelEmptyState: FC = () => {
  const t = useTranslations("activities.wheel");

  return <EmptyStateCard title={t("emptyTitle")} description={t("emptyDescription")} />;
};

export default WheelEmptyState;
