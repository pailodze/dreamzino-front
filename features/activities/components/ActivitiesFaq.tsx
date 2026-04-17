"use client";

import { FC, useState } from "react";
import { useTranslations } from "next-intl";
import type { IFaqItem } from "@/types/faq-item";
import ChevronDownIcon from "@/components/ui/icons/ChevronDownIcon";
import clsx from "clsx";

interface Props {
  items: IFaqItem[];
}

const ActivitiesFaq: FC<Props> = ({ items }) => {
  const t = useTranslations("activities.faq");
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-[14px] md:gap-4">
      <h3 className="font-alexandria font-semibold text-[18px] leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]">
        {t("title")}
      </h3>
      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const isOpen = openId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full flex-col rounded-xl bg-card p-3 text-left transition-colors md:p-4"
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-montserrat text-[14px] font-semibold leading-[1.5em] text-secondary">
                  {item.question}
                </span>
                <span
                  className={clsx(
                    "flex-shrink-0 text-secondary-icon transition-transform",
                    isOpen && "rotate-180",
                  )}
                >
                  <ChevronDownIcon width="20" height="20" />
                </span>
              </div>
              {isOpen && (
                <p className="mt-3 font-montserrat text-[14px] font-normal leading-[1.5em] text-text-primary">
                  {item.answer}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ActivitiesFaq;
