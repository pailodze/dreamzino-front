import { FC } from 'react';

interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
}

const StepCard: FC<StepCardProps> = ({ stepNumber, title, description }) => {
  return (
    <div className="bg-elevation rounded-[16px] md:rounded-[20px] p-5 flex md:flex-col md:justify-center items-center gap-4 md:py-[36px] md:px-[28px]">
      <div className="flex items-center justify-center rounded-[14px] w-12 h-12 md:w-14 md:h-14 bg-primary">
        <span className="font-gilroy font-bold text-[20px] leading-[30px] md:text-[24px] md:leading-[36px] text-[#0A0A0F]">
          {stepNumber}
        </span>
      </div>
      <div className="flex flex-col md:items-center gap-1">
        <h3 className="font-gilroy font-bold text-[16px] leading-[22px] md:text-[18px] md:leading-[26px] text-[#F9F9F9]">
          {title}
        </h3>
        <span className="font-gilroy font-bold text-[14px] leading-[21px] text-[#FFFFFF99]">
          {description}
        </span>
      </div>
    </div>
  );
};

export default StepCard;
