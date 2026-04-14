"use client";

import { FC, useState, useMemo } from "react";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import DocsMenuItem from "./DocsMenuItem";
import DocsMenuTrigger from "./DocsMenuTrigger";

interface MenuItem {
  labelKey: string;
  slug: string;
}

const DOCS_MENU_ITEMS: MenuItem[] = [
  { labelKey: "docs.generalFaq", slug: "general-faq" },
  { labelKey: "docs.responsibleGaming", slug: "responsible-gaming" },
  { labelKey: "docs.amlPolicy", slug: "aml-policy" },
  { labelKey: "docs.termsAndConditions", slug: "terms-and-conditions" },
  { labelKey: "docs.kycPolicy", slug: "kyc-policy" },
];

const DocsMenu: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations();

  const activeItem = useMemo(() => {
    return DOCS_MENU_ITEMS.find(
      (item) => pathname === `/docs/${item.slug}` || pathname.endsWith(`/docs/${item.slug}`)
    );
  }, [pathname]);

  const activeLabel = t(activeItem?.labelKey ?? DOCS_MENU_ITEMS[0].labelKey);
  const activeSlug = activeItem?.slug ?? DOCS_MENU_ITEMS[0].slug;

  const inactiveItems = useMemo(() => {
    return DOCS_MENU_ITEMS.filter((item) => item.slug !== activeSlug);
  }, [activeSlug]);

  const handleToggle = () => setIsOpen((prev) => !prev);

  const handleItemClick = () => setIsOpen(false);

  return (
    <div className="flex flex-col w-full bg-elevation rounded-[20px] md:py-2 flex-shrink-0 self-start">
      <div className="md:hidden">
        <DocsMenuTrigger label={activeLabel} isOpen={isOpen} onToggle={handleToggle} />
        <div
          className="overflow-hidden transition-all duration-300 ease-in-out"
          style={{ height: isOpen ? `${inactiveItems.length * 42}px` : "0px" }}
        >
          {inactiveItems.map((item) => (
            <DocsMenuItem
              key={item.slug}
              labelKey={item.labelKey}
              href={`/docs/${item.slug}`}
              onClick={handleItemClick}
            />
          ))}
        </div>
      </div>

      <div className="hidden md:flex flex-col">
        {DOCS_MENU_ITEMS.map((item) => (
          <DocsMenuItem
            key={item.slug}
            labelKey={item.labelKey}
            href={`/docs/${item.slug}`}
          />
        ))}
      </div>
    </div>
  );
};

export default DocsMenu;
