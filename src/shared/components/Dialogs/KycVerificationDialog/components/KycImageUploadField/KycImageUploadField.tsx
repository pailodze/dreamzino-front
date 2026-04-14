"use client";

import { FC } from "react";
import { Button } from "@heroui/button";
import ClipIcon from "@/shared/components/Icons/ClipIcon";
import clsx from "clsx";

interface IProps {
  label: string;
  fieldName: string;
  photoId: number | null;
  onClick: () => void;
}

const KycImageUploadField: FC<IProps> = ({
  label,
  fieldName,
  photoId,
  onClick,
}) => {
  const hasImage = photoId !== null;

  return (
    <div className="flex flex-col gap-1 flex-1">
      <span className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">{label}</span>
      <Button
        onPress={onClick}
        className={clsx('flex items-center rounded-[8px] justify-start w-full gap-2 min-h-11 h-11 py-2.5 px-4 bg-[#FFFFFF14] font-gilroy font-normal text-[14px] leading-[20px]', {
          "text-primary": !hasImage,
          "text-greens": hasImage,
        })}
      >
        <ClipIcon color={hasImage ? '#0ECC68' : '#FBCE04'} className="flex-shrink-0" />
        <div className="w-[75px] truncate">
          {hasImage ? `${fieldName}.jpg` : "Upload File"}
        </div>
      </Button>
    </div>
  );
};

export default KycImageUploadField;
