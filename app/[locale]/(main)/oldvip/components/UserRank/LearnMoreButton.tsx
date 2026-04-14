"use client";

import { FC } from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

interface Props {
  className?: string;
}

const LearnMoreButton: FC<Props> = ({ className }) => {
  const { open } = useDialog();

  const handleClick = () => {
    open(DialogsEnum.VipLevelDialog, {});
  };

  return (
    <>
      <button
        onClick={handleClick}
        className={`w-full px-6 py-3 rounded-xl bg-primary/10 text-primary text-sm md:text-base font-semibold text-center shadow-[0_0_0_1px_rgba(0,0,0,0.35)] transition-colors ${className || ''}`}
      >
        Learn more VIP level up system
      </button>
    </>
  );
};

export default LearnMoreButton;
