"use client";
import {FC} from "react";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import CategoryTabIcon from "./CategoryTabIcon";
import {CATEGORY_TABS} from "./category-tabs.config";
import SearchButton from "./SearchButton";

const CategoryTabs: FC = () => {
    const t = useTranslations("home");

    return (
        <nav className="relative w-full flex items-center gap-2">
            <div className="lg:hidden">
                <SearchButton />
            </div>
            <ul className="flex items-center gap-3 overflow-x-auto scrollbar-hide flex-1">
                {CATEGORY_TABS.map((tab, idx) => {
                    const isProviders = tab.id === "providers";
                    const bg = isProviders ? "bg-[#1F2432]" : "bg-[#151822]";
                    const textColor = isProviders ? "text-[rgba(198,208,255,0.7)]" : "text-[rgba(255,255,255,0.87)]";
                    return (
                        <li key={tab.id} className="flex-shrink-0">
                            <Link
                                href={tab.href}
                                className={`inline-flex items-center gap-2 h-[42px] px-4 rounded-full ${bg} hover:bg-[#FFFFFF14] transition-colors font-montserrat font-semibold text-[12.8px] leading-[18px] ${textColor} whitespace-nowrap shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]`}
                            >
                                <CategoryTabIcon iconKey={tab.iconKey} />
                                <span>{t(tab.labelKey)}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default CategoryTabs;
