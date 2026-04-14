"use client";

import React from "react";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { Button } from "@heroui/button";
import ChevronDownIcon from "@/shared/components/Icons/ChevronDownIcon";
import clsx from "clsx";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const WELCOME_PACK_FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-can-claim",
    question: "Who Can Claim Bonuses?",
    answer:
      "Unless stated otherwise, promotions are available only to new and/or eligible registered players. Some bonuses may be restricted based on location or account status.",
  },
  {
    id: "how-to-claim",
    question: "Who Can Claim Bonuses?",
    answer:
      "Unless stated otherwise, promotions are available only to new and/or eligible registered players. Some bonuses may be restricted based on location or account status.",
  },
  {
    id: "wagering",
    question: "Who Can Claim Bonuses?",
    answer:
      "Unless stated otherwise, promotions are available only to new and/or eligible registered players. Some bonuses may be restricted based on location or account status.",
  },
  {
    id: "withdrawals",
    question: "Who Can Claim Bonuses?",
    answer:
      "Unless stated otherwise, promotions are available only to new and/or eligible registered players. Some bonuses may be restricted based on location or account status.",
  },
];

interface WelcomePackFaqProps {
  className?: string;
}

const WelcomePackFaq: React.FC<WelcomePackFaqProps> = ({ className }) => (
  <div
    className={clsx(
      "flex flex-col w-full gap-4 p-5 rounded-[24px] bg-[#FFFFFF14] backdrop-blur-sm",
      className
    )}
  >
    <h2 className="font-gilroy font-black uppercase text-[32px] leading-[32px] text-white">
      FAQ
    </h2>

    <Accordion
      disableIndicatorAnimation={true}
      defaultExpandedKeys={[WELCOME_PACK_FAQ_ITEMS[0].id]}
      className="p-0 bg-transparent border-0  shadow-none [&_hr]:!bg-[#00000052]"
      itemClasses={{
        base: "!border-0 rounded-[12px] pt-[8px] overflow-hidden bg-transparent",
        heading: "",
        trigger: "px-6 py-2  bg-[#00000052] border border-transparent",
        title: "font-gilroy font-semibold text-[14px] leading-[24px] text-[#FFFFFF] data-[open=true]:text-primary",
        content: "px-6 pb- pt-0 bg-[#00000052] text-[14px] leading-[22px] text-[#FFFFFFB2]",
      }}
    >
      {WELCOME_PACK_FAQ_ITEMS.map((item) => (
        <AccordionItem
          key={item.id}
          aria-label={item.question}
          title={item.question}
          indicator={(props) => (
            <Button
              className={clsx(
                "min-w-0 min-h-0 w-10 h-10 rounded-[12px] border border-[#262744] bg-[#141528] flex items-center justify-center pointer-events-none transition-transform",
                {
                  "bg-[#262744]": props.isOpen,
                  "rotate-180": props.isOpen,
                }
              )}

            >
              <ChevronDownIcon
                width={"20"}
                height={"20"}
                className="flex-shrink-0 text-white" />
            </Button>
          )}
        >
          <p className="pt-1">{item.answer}</p>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
);

export default WelcomePackFaq;
