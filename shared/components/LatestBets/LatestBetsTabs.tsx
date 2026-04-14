"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
// import Link from "next/link";
// import { useSearchParams, usePathname } from "next/navigation";

const LatestBetsTabs: FC = () => {
  const t = useTranslations('games');
  // const searchParams = useSearchParams();
  // const pathname = usePathname();

  // const betTypeParam = searchParams.get("betType");
  // const activeTab: "live" | "highRoller" =
  //   betTypeParam === "HIGH_ROLLER" ? "highRoller" : "live";

  // const getTabHref = (tab: "live" | "highRoller") => {
  //   const params = new URLSearchParams(searchParams.toString());

  //   if (tab === "highRoller") {
  //     params.set("betType", "HIGH_ROLLER");
  //   } else {
  //     params.delete("betType");
  //   }

  //   return params.toString() ? `${pathname}?${params.toString()}` : pathname;
  // };

  return (
    <div className="flex p-1 gap-2 rounded-[12px] bg-elevation">
      <div className="flex-1 py-3 rounded-[8px] text-[14px] font-semibold text-center bg-elevation-dark text-white">
        {t('liveBets')}
      </div>
      {/* High Roller tab commented out
      <Link
        href={getTabHref("highRoller")}
        scroll={false}
        className={`flex-1 py-3 rounded-[12px] text-[14px] font-semibold transition-all text-center ${
          activeTab === "highRoller"
            ? "bg-elevation-dark text-white"
            : "text-gray-400 hover:text-gray-300"
        }`}
      >
        High Roller
      </Link>
      */}
    </div>
  );
};

export default LatestBetsTabs;
