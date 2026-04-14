"use client";

import { FC } from "react";
import HelpCenterIcon from "@/shared/components/Icons/HelpCenterIcon";
import LiveSupportButton from "../LiveSupportButton";
import { useTranslations } from "next-intl";

const DocsHeader: FC = () => {
  const t = useTranslations();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <HelpCenterIcon />
        <h2 className="font-gilroy font-bold text-[20px] leading-[24px] text-white md:text-[24px] md:leading-[28px]">
          {t('navigation.helpCenter')}
        </h2>
      </div>
      <LiveSupportButton />
    </div>
  );
};

export default DocsHeader;
