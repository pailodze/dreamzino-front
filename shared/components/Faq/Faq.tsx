"use client";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT } from "@/shared/components/Typography/constants/typography-map";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import ChevronDownIcon from "@/shared/components/Icons/ChevronDownIcon";
import { Button } from "@heroui/button";
import clsx from "clsx";
import { IFaqConstantItem } from "@/shared/components/Faq/types/interfaces/faq-constant-item.interface";
import { FC } from "react";
import DOMPurify from "dompurify";
import {useTranslations} from "next-intl";
import { Handjet } from "next/font/google";

const sanitize = (html: string) =>
  typeof window !== "undefined" ? DOMPurify.sanitize(html) : html;

interface Props {
  items: IFaqConstantItem[];
}

const Faq: FC<Props> = (props) => {
  const t = useTranslations();


  return (
    <Accordion
      disableIndicatorAnimation={true}
      className="p-0 bg-surface-contrast-black-40 rounded-xl overflow-hidden"
      itemClasses={{
        trigger: "p-4 !border-stroke-active",
        title: `${TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[TypographyTypeEnum.BodyThreeMedium]} text-white`,
        content: `p-4 pt-0 ${TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[TypographyTypeEnum.BodyThreeMedium]} !text-text-contrast`,
      }}
    >
      {props.items.map((faq) => (
        <AccordionItem
          key={faq.title}
          aria-label={t(faq.title)}
          title={t(faq.title)}
          indicator={(props) => {
            return (
              <Button
                className={clsx("min-w-0 min-h-0 w-8 h-8 pointer-events-none", {
                  "bg-surface-contrast-light-15": props.isOpen,
                  "bg-transparent": !props.isOpen,
                  "rotate-180": props.isOpen,
                })}
              >
                <ChevronDownIcon
                  width={"24"}
                  height={"24"}
                  className="flex-shrink-0"
                />
              </Button>
            );
          }}
        >
          <div dangerouslySetInnerHTML={{
            __html: sanitize('<div class="prose max-w-none">' + t(faq.content)+ '</div>'),
          }}></div>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default Faq;
