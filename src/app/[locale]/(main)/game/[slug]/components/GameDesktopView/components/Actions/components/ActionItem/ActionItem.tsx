"use client";
import { FC, ReactNode } from "react";

interface Props {
  icon: ReactNode;
  onClick: () => void;
}

const ActionItem: FC<Props> = (props) => {
  return (
    <button
      onClick={props.onClick}
      className="p-2 flex items-center justify-center"
    >
      {props.icon}
    </button>
  );
};

export default ActionItem;
