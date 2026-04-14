"use client";
import LanguageSwitcherItem from "@/shared/components/SideNav/components/LanguageSwitcherItem/LanguageSwitcherItem";

import useSideMenuStore from "@/shared/stores/side-menu.store";
import clsx from "clsx";
import { useDisclosure } from "@heroui/use-disclosure";
import LanguageSwitcherDialog from "@/shared/components/Dialogs/LanguageSwitcherDialog/LanguageSwitcherDialog";
import ArrowRightIcon from "@/shared/components/Icons/ArrowRightIcon";
import useLanguageSwticherHook from "@/shared/hooks/use-langauge-switcher/use-language-swticher.hook";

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
