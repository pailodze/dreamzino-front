"use client";

import { FC } from "react";
import { Button } from "@heroui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import clsx from "clsx";

interface DocsMenuItemProps {
  labelKey: string;
  href: string;
  onClick?: () => void;
}

const DocsMenuItem: FC<DocsMenuItemProps> = ({ labelKey, href, onClick }) => {
  const pathname = usePathname();
  const t = useTranslations();
  const isActive = pathname === href || pathname.endsWith(href);

  return (
    <Button
      as={Link}
      href={href}
      onPress={onClick}
      className={clsx(
        "py-[13.5px] md:py-3 bg-transparent rounded-none justify-start px-4 md:px-5 min-h-[42px] w-full font-gilroy font-bold text-[14px] leading-[18px]",
        {
          "text-primary": isActive,
          "text-white": !isActive,
        }
      )}
    >
      {t(labelKey)}
    </Button>
  );
};

export default DocsMenuItem;
