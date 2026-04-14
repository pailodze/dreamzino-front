"use client";
import ActionItem from "@/app/[locale]/(main)/game/[slug]/components/GameDesktopView/components/Actions/components/ActionItem/ActionItem";
import { FC, ReactNode } from "react";

interface Props {
  items: {
    icon: ReactNode;
    onClick: () => void;
  }[];
}

const Actions: FC<Props> = (props) => {
  return (
    <div className="bg-surface-contrast-black-50 flex items-center gap-3 rounded-xl py-1 px-2">
      {props.items.map((item, idx) => (
        <ActionItem key={idx} {...item} />
      ))}
    </div>
  );
};

export default Actions;
