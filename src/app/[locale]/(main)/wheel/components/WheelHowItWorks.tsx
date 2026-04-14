"use client";

import React from "react";
import { useTranslations } from "next-intl";

const WheelHowItWorks = () => {
  const t = useTranslations('wheel');

  const steps = [
    {
      title: t('step1Title'),
      lines: [t('step1Line1'), t('step1Line2')],
    },
    {
      title: t('step2Title'),
      lines: [t('step2Line1'), t('step2Line2')],
    },
    {
      title: t('step3Title'),
      lines: [t('step3Line1')],
    },
    {
      title: t('step4Title'),
      lines: [t('step4Line1'), t('step4Line2')],
    },
    {
      title: t('step5Title'),
      lines: [t('step5Line1')],
    },
  ];

  return (
    <div className="flex-shrink-0 flex-1  w-full rounded-[16px] bg-elevation p-5 md:p-6 flex flex-col gap-4 md:gap-5">
      <div className="flex flex-col items-start gap-1">
        <h2 className="font-gilroy font-black text-[20px] leading-[24px] md:text-[28px] md:leading-[32px] text-white uppercase tracking-[0.08em]">
          {t('howItWorks')}
        </h2>
        <div className="font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFC804]">
          {t('followStepsToWin')}
        </div>
      </div>
      <div className="flex flex-col gap-3 md:gap-3.5">
        {steps.map((step, index) => (
          <div
            key={index}
            className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex items-start justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5 md:gap-2">
              <p className="font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white">
                {step.title}
              </p>
              {step.lines.length > 0 && (
                <ul className="list-none flex flex-col gap-0.5">
                  {step.lines.map((line, lineIndex) => (
                    <li
                      key={lineIndex}
                      className="font-gilroy text-[14px] md:text-[14px] leading-[18px] md:leading-[20px] text-[#FFFFFFCC]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex items-center justify-center w-10 h-10 md:w-8 md:h-8 rounded-[12px] bg-primary/[0.04] text-primary font-gilroy font-bold text-[12px] md:text-[14px] flex-shrink-0">
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WheelHowItWorks;
