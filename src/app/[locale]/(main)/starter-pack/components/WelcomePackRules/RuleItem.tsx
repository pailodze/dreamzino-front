import React from "react";

interface RuleItemProps {
  number: number;
  text: string;
}

const RuleItem = ({ number, text }: RuleItemProps) => {
  return (
    <div className="flex items-start gap-2">
      <p className="font-gilroy text-[12px] md:text-[14px] leading-[18px] md:leading-[20px] text-[#FFFFFFCC]">
        {text}
      </p>
    </div>
  );
};

export default RuleItem;
