import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";

const EmptyDepositBonuses = () => (
  <div className="flex flex-col gap-4 z-30">
    <Heading tag={'span'} type={HeadingTypeEnum.HeadlineFour}>Deposit Bonus</Heading>
    <div className="relative h-[136px] md:h-[273px] flex flex-col gap-1 items-center justify-center border-stroke-white-20% border rounded-2xl overflow-hidden">
      <div className="w-[279px] h-[160px] -z-10 opacity-40   blur-[50px] bg-[linear-gradient(to_right,_#7D3FF8,_#19193E)] absolute top-0 left-0"></div>
      <svg width="108" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[108px] h-[80px] md:w-[216px] md:h-[160px] text-text-muted">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
        <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
      <Typography
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
        className="max-w-[190px] text-center"
      >
        You don&#39;t have any bonuses yet.
      </Typography>
    </div>
  </div>
);

export default EmptyDepositBonuses;
