"use client";
import LanguageSwitcherItem from "@/components/layout/side-nav/components/LanguageSwitcherItem/LanguageSwitcherItem";

import useSideMenuStore from "@/store/side-menu";
import clsx from "clsx";
import { useDisclosure } from "@heroui/use-disclosure";
import LanguageSwitcherDialog from "@/features/dialogs/components/dialogs/LanguageSwitcherDialog/LanguageSwitcherDialog";
import ArrowRightIcon from "@/components/ui/icons/ArrowRightIcon";
import useLanguageSwticherHook from "@/hooks/use-language-switcher";

const LanguageSwitcher = () => {
  const { isOpen: isSideMenuOpen } = useSideMenuStore();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { locale } = useLanguageSwticherHook();

  return (
    <>
      <button
        onClick={isSideMenuOpen ? onOpen : undefined}
        className={clsx(
          "border-1 border-stroke-contrast rounded-lg bg-[#00001440] flex items-center",
          {
            "py-[11px] px-[15px] justify-between": isSideMenuOpen,
            "p-[7px] justify-center cursor-default": !isSideMenuOpen,
          },
        )}
      >
        <LanguageSwitcherItem selectedLanguage={locale} />
        {isSideMenuOpen && <ArrowRightIcon width={"20"} height={"20"} />}
      </button>
      <LanguageSwitcherDialog isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
};

export default LanguageSwitcher;
