"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Accordion, AccordionItem } from "@heroui/accordion";
import ChevronDownIcon from "@/shared/components/Icons/ChevronDownIcon";
import clsx from "clsx";

const HowItWorks = () => {
  const t = useTranslations('starterPack');

  const steps = [
    {
      id: "step-1",
      titleKey: "step1Title",
      lines: [
        t('step1Line1'),
        t('step1Line2'),
        t('step1Line3'),
        t('step1Line4'),
        t('step1Line5'),
      ],
    },
    {
      id: "step-2",
      titleKey: "step2Title",
      lines: [
        t('step2Line1'),
        t('step2Line2'),
      ],
    },
    {
      id: "step-3",
      titleKey: "step3Title",
      lines: [
        t('step3Line3'),
      ],
    },
    {
      id: "step-4",
      titleKey: "step4Title",
      lines: [
        t('step4Line1'),
        t('step4Line2'),
        t('step4Line3'),
        t('step4Line4'),
        t('step4Line5'),
      ],
    },
    {
      id: "step-5",
      titleKey: "step5Title",
      lines: [
        t('step5Line1'),
        t('step5Line2'),
      ],
    },
  ];

  const examples = [
    t('example1'),
    t('example2'),
  ];

  return (
    <div className="flex-shrink-0 flex-1  w-full rounded-[16px] bg-elevation p-5 md:p-6 flex flex-col gap-4 md:gap-5">
      <div className="flex flex-col items-start gap-1">
        <h2 className="font-gilroy font-black text-[20px] leading-[24px] md:text-[28px] md:leading-[32px] text-white uppercase tracking-[0.08em]">
          {t('howItWorks')}
        </h2>
        <div className="font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFC804]">
          {t('followStepsToWin').split(t('steps'))[0]}<span className="text-primary">{t('steps')}</span>{t('followStepsToWin').split(t('steps'))[1]}
        </div>
      </div>

      <Accordion
        selectionMode="multiple"
        disableIndicatorAnimation
        defaultExpandedKeys={["step-1"]}
        className="p-0 flex flex-col gap-1 [&_hr]:!bg-transparent"
        itemClasses={{
          base: "!border-0 !rounded-[16px] !bg-elevation-dark !shadow-none overflow-hidden",
          heading: "",
          trigger: "px-4 py-4 md:px-6 md:py-5 gap-4",
          title: "font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white",
          content: "px-4 pb-4 pt-0 md:px-6 md:pb-5",
        }}
      >
        {steps.map((step) => (
          <AccordionItem
            key={step.id}
            aria-label={t(step.titleKey as any)}
            title={t(step.titleKey as any)}
            indicator={(props) => (
              <div
                className={clsx(
                  "flex items-center justify-center w-10 h-10 md:w-8 md:h-8 rounded-[12px] bg-primary/[0.04] flex-shrink-0 transition-transform",
                  { "rotate-180": props.isOpen }
                )}
              >
                <ChevronDownIcon className="text-primary" />
              </div>
            )}
          >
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
          </AccordionItem>
        ))}
      </Accordion>

      <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-1.5 md:gap-2">
        <p className="font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white">
          {t('examples')}
        </p>
        <ul className="list-decimal list-inside flex flex-col gap-0.5">
          {examples.map((example, index) => (
            <li
              key={index}
              className="font-gilroy text-[12px] md:text-[14px] leading-[18px] md:leading-[20px] text-[#FFFFFFCC]"
            >
              {example}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HowItWorks;
