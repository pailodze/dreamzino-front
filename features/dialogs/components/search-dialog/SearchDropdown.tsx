"use client";
import { motion } from "framer-motion";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag";
import useSearchStore from "@/features/search/stores";
import dynamic from "next/dynamic";
import Tags from "@/features/dialogs/components/search-dialog/Tags";
import {useTranslations} from "next-intl";

const SearchHistory = dynamic(
  () =>
    import(
      "@/features/dialogs/components/search-dialog/SearchHistory"
    ),
  { ssr: false },
);

const SearchDropdown = () => {
  const t = useTranslations();
  const { setIsDropdownHovered, searchHistory } = useSearchStore();
  return (
    <motion.div
      onPointerEnter={() => setIsDropdownHovered(true)}
      onPointerLeave={() => setIsDropdownHovered(false)}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute p-4 md:p-6 mt-2 z-30 w-full min-h-[366px] rounded-xl bg-surface-contrast-light-30 flex flex-col gap-6"
    >
      <Typography
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
        className={"!text-text-secondary-text text-center"}
      >
        {t('games.searchRequires3Chars')}
      </Typography>
      <div className="flex flex-col gap-6 md:gap-4">
        {!!searchHistory.length && <SearchHistory />}
        <Tags />
      </div>
    </motion.div>
  );
};

export default SearchDropdown;
