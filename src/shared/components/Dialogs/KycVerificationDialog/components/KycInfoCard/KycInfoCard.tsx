"use client";

import { FC, ReactNode } from "react";

interface IProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const KycInfoCard: FC<IProps> = ({ icon, title, description }) => {
  return (
    <div className="flex gap-2">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex flex-col gap-1">
        <h3 className="font-gilroy font-semibold text-[16px] leading-[20px] text-white">
          {title}
        </h3>
        <p className="font-gilroy font-medium text-[12px] leading-[16px] text-[#FFFFFF99]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default KycInfoCard;
