"use client";

import { FC } from "react";
import { Button } from "@heroui/button";
import LiveSupportIcon from "@/shared/components/Icons/LiveSupportIcon";
import { useTranslations } from "next-intl";

const LiveSupportButton: FC = () => {
  const t = useTranslations();

  return (
    <Button className="min-h-9 min-w-[152px] bg-elevation rounded-[20px] py-1.5 pr-4 pl-2.5 flex items-center justify-center gap-2 font-gilroy text-[16px] leading-[20px]">
      <LiveSupportIcon />
      <span>{t('navigation.liveSupport')}</span>
    </Button>
  );
};

export default LiveSupportButton;
