"use client";

import { FC } from "react";
import { Button } from "@heroui/button";
import ChevronDownIcon from "@/shared/components/Icons/ChevronDownIcon";
import clsx from "clsx";

interface DocsMenuTriggerProps {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
}

const DocsMenuTrigger: FC<DocsMenuTriggerProps> = ({ label, isOpen, onToggle }) => {
  return (
    <Button
      onPress={onToggle}
      className="bg-transparent rounded-none justify-between px-4 py-[13.5px] min-h-[50px] h-[50px] w-full font-gilroy font-bold text-[14px] leading-[18px] text-primary"
    >
      <span>{label}</span>
      <ChevronDownIcon
        color="white"
        className={clsx("transition-transform duration-300", {
          "rotate-180": isOpen,
        })}
      />
    </Button>
  );
};

export default DocsMenuTrigger;
