"use client";
import useSideMenuStore from "@/store/side-menu";
import { FC, ReactNode, } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface Props {
  children: ReactNode;
}

const MainLayoutProvider: FC<Props> = (props) => {
  const { isOpen } = useSideMenuStore();
  const pathname = usePathname();
  const isSportsbook = pathname.includes('/sportsbook');

  return (
    <div className={clsx("relative min-h-screen", { "overflow-hidden": !isSportsbook })}>
      <div
        className={clsx(
          "transition-all lg:pb-0 bg-background pt-[60px]",
          {
            "lg:ml-[256px]": isOpen,
            "lg:ml-[58px]": !isOpen,
          },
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
