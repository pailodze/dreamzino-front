"use client";
import { Select } from "@heroui/select";
import { routing } from "@/i18n/routing";
import { SelectItem } from "@heroui/select";
import ArrowDown from "@/shared/components/Icons/ArrowDown";
import { useTranslations } from "next-intl";
import Image from "next/image";
import SelectedIcon from "@/shared/components/Icons/SelectedIcon";
import SelectedItem from "@/shared/components/LanguageSwitcherFooter/components/SelectedItem/SelectedItem";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import useLanguageSwitcher from "@/shared/hooks/use-langauge-switcher/use-language-swticher.hook";

const LanguageSwitcherFooter = () => {
  const t = useTranslations("languageSwitcher");
  const {onSelectChange, isPending, locale, locales} = useLanguageSwitcher();
  const disabledKeys = isPending ? routing.locales : [];

  // Only use locale if it's a valid locale from the routing config
  const validLocale = routing.locales.includes(locale as typeof routing.locales[number])
    ? locale
    : routing.defaultLocale;

  return (
    <Select
      aria-label="Select language"
      disabledKeys={disabledKeys}
      selectorIcon={<ArrowDown />}
      popoverProps={{ offset: 8 }}
      selectedKeys={[validLocale]}
      onChange={(e) => onSelectChange(e.target.value)}
      renderValue={(items) => {
        return items.map(
          (item) =>
            item.key && (
              <SelectedItem
                  key={item.key}
                id={item.key.toString()}
                label={t(item.key.toString())}
              />
            ),
        );
      }}
      classNames={{
        trigger:
          "min-h-[40px] py-2.5  rounded-lg max-w-full w-full bg-elevation-dark data-[hover=true]:bg-elevation-dark bg-elevation-dark",
        popoverContent: "p-0 pt-3 bg-elevation-dark rounded-lg",
        listbox: "p-0",
      }}
    >
      {locales.map((locale) => {
        return (
          <SelectItem
            classNames={{
              base: "py-2 px-3 rounded-none data-[hover=true]:!bg-elevation-dark",
              title: "flex items-center justify-start gap-2",
              selectedIcon: "w-fit h-fit",
            }}
            key={locale.key}
            textValue={locale.label}
            selectedIcon={(icon) =>
              icon.isSelected && <SelectedIcon width={"20"} height={"20"} />
            }
          >
            <Image className={'w-[24px] h-[24px] rounded-[50%] object-cover'} src={locale.flag} width={24} height={24} alt={"Flag"} />
            <Typography
              type={TypographyTypeEnum.LabelTwoMedium}
              htmlTag={TypographyHtmlTagEnum.Span}
            >
              {locale.label}
            </Typography>
          </SelectItem>
        );
      })}
    </Select>
  );
};

export default LanguageSwitcherFooter;
