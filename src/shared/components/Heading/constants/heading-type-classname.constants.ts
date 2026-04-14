import { BASE_HEADING_STYLES } from "@/shared/components/Heading/constants/base-heading-styles.constant";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";

export const HEADING_TYPE_CONFIG: {
  [key in HeadingTypeEnum]: {
    classNames: string;
  };
} = {
  [HeadingTypeEnum.HeadlineOneExtraBold]: {
    ...BASE_HEADING_STYLES.h1_32_40,
    classNames: `${BASE_HEADING_STYLES.h1_32_40.class} font-extrabold`,
  },
  [HeadingTypeEnum.HeadlineOneBold]: {
    ...BASE_HEADING_STYLES.h1_32_40,
    classNames: `${BASE_HEADING_STYLES.h1_32_40.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineTwoBlack]: {
    ...BASE_HEADING_STYLES.h2_24_28,
    classNames: `${BASE_HEADING_STYLES.h2_24_28.class} font-black`,
  },
  [HeadingTypeEnum.HeadlineTwoBold]: {
    ...BASE_HEADING_STYLES.h2_24_28,
    classNames: `${BASE_HEADING_STYLES.h2_24_28.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineThreeBold]: {
    ...BASE_HEADING_STYLES.h3_20_24,
    classNames: `${BASE_HEADING_STYLES.h3_20_24.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineThreeSemiBold]: {
    ...BASE_HEADING_STYLES.h3_20_24,
    classNames: `${BASE_HEADING_STYLES.h3_20_24.class} font-semibold`,
  },
  [HeadingTypeEnum.HeadlineThreeMedium]: {
    ...BASE_HEADING_STYLES.h3_20_24,
    classNames: `${BASE_HEADING_STYLES.h3_20_24.class} font-medium`,
  },
  [HeadingTypeEnum.HeadlineFour]: {
    ...BASE_HEADING_STYLES.h4_18_22,
    classNames: `${BASE_HEADING_STYLES.h4_18_22.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineFiveMedium]: {
    ...BASE_HEADING_STYLES.h5_20,
    classNames: `${BASE_HEADING_STYLES.h5_20.class} font-medium`,
  },
  [HeadingTypeEnum.HeadlineFiveBold]: {
    ...BASE_HEADING_STYLES.h5_20,
    classNames: `${BASE_HEADING_STYLES.h5_20.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineFiveSemiBold]: {
    ...BASE_HEADING_STYLES.h5_20,
    classNames: `${BASE_HEADING_STYLES.h5_20.class} font-semibold`,
  },
  [HeadingTypeEnum.HeadlineSixBold]: {
    ...BASE_HEADING_STYLES.h6_14_18,
    classNames: `${BASE_HEADING_STYLES.h6_14_18.class} font-bold`,
  },
  [HeadingTypeEnum.HeadlineSixMedium]: {
    ...BASE_HEADING_STYLES.h6_14_18,
    classNames: `${BASE_HEADING_STYLES.h6_14_18.class} font-medium`,
  },
};
