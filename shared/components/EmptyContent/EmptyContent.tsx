'use client';
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import {useTranslations} from "next-intl";

const EmptyContent = () => {
  const t = useTranslations();

  return (
     <div
         className={"flex flex-col gap-4 items-center justify-center min-h-[30vh]"}
     >
       <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="none"/>
         <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
         <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
       </svg>
       <Typography
           type={TypographyTypeEnum.BodyThreeSemiBold}
           htmlTag={TypographyHtmlTagEnum.Div}
           className="!text-text-secondary"
       >
         {t('common.nothingToDisplay')}
       </Typography>
     </div>
 )
};

export default EmptyContent;
