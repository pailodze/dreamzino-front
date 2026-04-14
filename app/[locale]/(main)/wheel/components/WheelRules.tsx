"use client";

import React from "react";
import { useTranslations } from "next-intl";

const bulletItemClass = "flex items-start gap-2";
const bulletDotClass = "mt-[6px] h-1 w-1 rounded-full bg-[#ffffff] flex-shrink-0";
const bulletTextClass = "font-gilroy text-[14px] leading-[20px] text-[#FFFFFFCC]";

const WheelRules = () => {
  const t = useTranslations('wheel');

  return (
    <div className="flex-shrink-0 flex-1  w-full rounded-[16px] bg-elevation p-5 md:p-6 flex flex-col gap-4 md:gap-5">
      <div className="flex flex-col items-start gap-1">
        <h2 className="font-gilroy font-black text-[20px] leading-[24px] md:text-[28px] md:leading-[32px] text-white uppercase tracking-[0.08em]">
          {t('rules')}
        </h2>
        <div className="font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFC804]">
          {t('followConditionsToWin')}
        </div>
      </div>

      <div className="flex flex-col gap-3 md:gap-3.5">
        {/* General Rules */}
        <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-2">
          <ul className="list-none flex flex-col gap-1">
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('rule1')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('rule2')}
              </span>
            </li>
          </ul>
        </div>

        {/* Earning the Ticket */}
        <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-2">
          <p className="font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white">
            {t('earningTheTicket')}
          </p>
          <ul className="list-none flex flex-col gap-1">
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('earningTicketDesc')}
              </span>
            </li>
          </ul>
        </div>

        {/* Multiplier Rules */}
        <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-2">
          <p className="font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white">
            {t('multiplierRules')}
          </p>
          <ul className="list-none flex flex-col gap-1">
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('multiplierRule1')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('multiplierRule2')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('multiplierRule3')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('multiplierRule4')}
              </span>
            </li>
          </ul>
        </div>

        {/* Using the Freespin Wheel */}
        <div className="rounded-[16px] bg-elevation-dark px-4 py-4 md:px-6 md:py-5 flex flex-col gap-2">
          <p className="font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[22px] text-white">
            {t('usingFreespinWheel')}
          </p>
          <ul className="list-none flex flex-col gap-1">
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('freespinRule1')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('freespinRule2')}
              </span>
            </li>
            <li className={bulletItemClass}>
              <span className={bulletDotClass} />
              <span className={bulletTextClass}>
                {t('freespinRule3')}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WheelRules;
