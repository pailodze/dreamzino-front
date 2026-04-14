"use client";
import useSideMenuStore from "@/shared/stores/side-menu.store";
import { FC, ReactNode, } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface Props {
  children: ReactNode;
}

const CATEGORY_PAGES = ['slots', 'live-casino', 'crash-games', 'crash-games', 'lottery'];

const MainLayoutProvider: FC<Props> = (props) => {
  const { isOpen } = useSideMenuStore();
  const pathname = usePathname();
  const isCosmicCasino = pathname.includes('/cosmic-casino');
  const isSportsbook = pathname.includes('/sportsbook');
  const isCategoryPage = CATEGORY_PAGES.some(category => {
    const segments = pathname.split('/');
    return segments.includes(category);
  });

  return (
    <div className={clsx("relative min-h-screen", { "overflow-hidden": !isSportsbook })}>
      <div
        className={clsx(
          "transition-all lg:pb-0 bg-background",
          {
            "lg:ml-[256px]": isOpen,
            "lg:ml-[58px]": !isOpen,
          },
          isCosmicCasino ? "pt-[76px] pb-0" : isSportsbook ? "pt-[76px] pb-[70px] lg:pb-0" : {
            "pt-[76px]": true,
            "pb-[183px] lg:pb-0": isCategoryPage,
            "pb-[70px] lg:pb-0": !isCategoryPage,
          }
        )}
      >
        <div className="relative">
          {props.children}
        </div>
      </div>
      {isSportsbook && (
        <style>{`
          [data-layout="footer"] { display: none; }
          .z-50 { z-index: 10000 !important; }
        `}</style>
      )}
    </div>
  );
};

export default MainLayoutProvider;
