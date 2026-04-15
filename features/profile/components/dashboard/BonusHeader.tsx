import React, { FC } from 'react';

interface BonusHeaderProps {
  title: string;
  subtitle: string;
  description: string;
}

const BonusHeader: FC<BonusHeaderProps> = ({ title, subtitle, description }) => {
  return (
    <div className="flex flex-col gap-1 max-w-[260px]">
      <h2 className="font-gilroy font-semibold text-[14px] leading-[16px] text-white">
        {title}
      </h2>
      <h3 className="font-gilroy font-black text-[20px] leading-[24px] text-primary">
        {subtitle}
      </h3>
      <h4 className="font-gilroy font-medium text-[12px] leading-[16px] text-[#ffffffcc]">
        {description}
      </h4>
    </div>
  );
};

export default BonusHeader;
