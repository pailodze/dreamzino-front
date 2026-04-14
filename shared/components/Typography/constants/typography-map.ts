import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";

export const TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT: {
  [key in TypographyTypeEnum]: string;
} = {
  [TypographyTypeEnum.H1]: "font-alexandria text-[39px] leading-[46.8px] font-bold",
  [TypographyTypeEnum.H2]: "font-alexandria text-[31px] leading-[40.3px] font-bold",
  [TypographyTypeEnum.H3]: "font-alexandria text-[25px] leading-[35px] font-bold",
  [TypographyTypeEnum.H4]: "font-alexandria text-[18px] leading-[27px] font-semibold",
  [TypographyTypeEnum.H5]: "font-alexandria text-[16px] leading-[24px] font-bold",
  [TypographyTypeEnum.Body]: "font-montserrat text-[16px] leading-[24px] font-normal",
  [TypographyTypeEnum.Sm]: "font-montserrat text-[14px] leading-[21px] font-semibold",
  [TypographyTypeEnum.Xs]: "font-montserrat text-[12.8px] leading-[17.92px] font-semibold",
  [TypographyTypeEnum.Xxs]: "font-montserrat text-[10px] leading-[16px] font-semibold",
};
