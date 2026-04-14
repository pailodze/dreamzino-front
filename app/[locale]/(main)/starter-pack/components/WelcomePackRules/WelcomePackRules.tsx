"use client";

import React from "react";
import { useTranslations } from "next-intl";
import RuleItem from "./RuleItem";
import clsx from "clsx";

interface WelcomePackRulesProps {
    heading: string;
    subtitle: React.ReactNode;
    rules: string[];
    className?: string;
}

const WelcomePackRules = ({ heading, subtitle, rules, className }: WelcomePackRulesProps) => {
    const t = useTranslations('starterPack');

    return (
        <><div
            className={clsx(
                "rounded-[16px] p-5 md:p-6 bg-elevation flex flex-col gap-4 md:gap-5",
                className
            )}
        >
            <div className="flex flex-col items-start gap-1">
                <h2 className="font-gilroy font-black text-[24px] leading-[28px] md:text-[28px] md:leading-[32px] text-white uppercase tracking-[0.08em]">
                    {heading}
                </h2>
                <div className="font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFC804]">
                    {subtitle}
                </div>
            </div>
            <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-2 md:gap-2.5">
                {rules.map((rule, idx) => (
                    <RuleItem key={idx} number={idx + 1} text={rule} />
                ))}
            </div>
        <div className="w-full rounded-[14px] bg-primary/10 px-4 py-3 md:px-6 md:py-3.5 flex items-center gap-2 md:gap-3">
                <img
                    src="/icons/alert.svg"
                    alt="Alert icon"
                    className="w-6 h-6 flex-shrink-0" />
                <p className="font-gilroy font-semibold text-[12px] md:text-[14px] leading-[18px] md:leading-[20px] text-primary">
                    {t('importantNotice')}
                </p></div>
            </div></>
    );
};

export default WelcomePackRules;
