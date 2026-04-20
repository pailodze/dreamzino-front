"use client";
import useSideMenuStore from "@/store/side-menu";
import clsx from "clsx";
import Menu from "@/components/layout/side-nav/components/Menu/Menu";
import { Drawer } from "@heroui/drawer";
import { FC, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useViewport } from "@/hooks/use-viewport";
import { DrawerContent } from "@heroui/drawer";
import { IGameCategory } from "@/types/game-category";
import { useSwipeDown } from "@/hooks/use-swipe-down";
import Image from "next/image";
import useLanguageSwticherHook from "@/hooks/use-language-switcher";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { show as showIntercom } from "@intercom/messenger-js-sdk";

interface SidenavLanguagePickerProps {
  isOpen: boolean;
  locale: string;
  locales: { key: string; label: string; flag: string }[];
  disabledKeys: readonly string[];
  onSelectChange: (value: string) => void;
}

const SidenavLanguagePicker: FC<SidenavLanguagePickerProps> = ({
  isOpen,
  locale,
  locales,
  disabledKeys,
  onSelectChange,
}) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const currentLocale = locales.find((item) => item.key === locale);

  useLayoutEffect(() => {
    if (open && triggerRef.current) {
      setRect(triggerRef.current.getBoundingClientRect());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (!currentLocale) return null;

  const PANEL_OFFSET = 8;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          "min-h-[42px] h-[42px] rounded-2xl bg-transparent border border-secondary-stroke flex items-center justify-center",
          isOpen ? "w-full gap-2 px-0" : "w-[42px] px-0"
        )}
      >
        <Image
          className="w-[18px] h-[18px] rounded-full object-cover shrink-0"
          src={currentLocale.flag}
          width={18}
          height={18}
          alt="Flag"
        />
        {isOpen && (
          <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
            {currentLocale.label}
          </span>
        )}
      </button>
      {open && rect && typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            role="listbox"
            className="fixed z-[70] p-0 pt-3 bg-card rounded-2xl shadow-lg overflow-hidden"
            style={{
              left: rect.left,
              top: rect.top - PANEL_OFFSET,
              transform: "translateY(-100%)",
              width: rect.width,
              minWidth: 240,
            }}
          >
            <ul className="flex flex-col py-1">
              {locales.map((item) => {
                const isDisabled = disabledKeys.includes(item.key);
                const isSelected = item.key === locale;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() => {
                        if (isDisabled) return;
                        onSelectChange(item.key);
                        setOpen(false);
                      }}
                      className={clsx(
                        "flex items-center gap-2 w-full py-2 px-3 text-left transition-colors",
                        isDisabled
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:bg-card-light",
                        isSelected && "bg-card-light"
                      )}
                    >
                      <Image
                        className="w-[18px] h-[18px] rounded-full object-cover shrink-0"
                        src={item.flag}
                        width={18}
                        height={18}
                        alt="Flag"
                      />
                      <span className="font-montserrat font-semibold text-[12.8px] text-secondary truncate">
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>,
          document.body
        )}
    </>
  );
};

interface Props {
  isUserLoggedIn: boolean;
  gameCategories: IGameCategory[];
  isUserSelfExcludedOrFrozen: boolean;
}

const LiveChatIcon = () => (
  <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M11.1635 0.00482076C9.37258 -0.0552774 7.60789 0.447798 6.11787 1.44323C4.44253 2.56329 3.21558 4.23802 2.65266 6.17307C2.50022 6.15446 2.31768 6.16267 2.10094 6.22397C1.2917 6.45386 0.683326 7.11668 0.409656 7.7007C0.0544326 8.46177 -0.095265 9.46861 0.0626427 10.5075C0.219456 11.5433 0.657054 12.3971 1.20439 12.9272C1.75338 13.4576 2.37324 13.63 2.989 13.5006C3.90579 13.3049 4.36036 13.1585 4.23201 12.3046L3.61078 8.16402C3.67387 7.03708 3.99811 5.94024 4.55789 4.96013C5.11766 3.98001 5.89765 3.14347 6.83625 2.51656C8.10117 1.67033 9.5996 1.24202 11.1207 1.2919C12.6417 1.34178 14.1089 1.86733 15.3156 2.79461C16.1488 3.43341 16.8339 4.24488 17.324 5.17334C17.8141 6.1018 18.0976 7.12529 18.155 8.1736L17.7204 11.0698C17.2489 12.3624 16.4205 13.4949 15.3315 14.3358C14.2424 15.1767 12.9373 15.6916 11.5675 15.8208H9.71581C9.6025 15.8205 9.49026 15.8426 9.38553 15.8859C9.2808 15.9291 9.18563 15.9926 9.10548 16.0727C9.02534 16.1528 8.9618 16.2479 8.9185 16.3526C8.87521 16.4573 8.85302 16.5695 8.8532 16.6828V17.1377C8.85298 17.251 8.87515 17.3632 8.91843 17.468C8.9617 17.5727 9.02524 17.6679 9.10539 17.748C9.18553 17.8281 9.28071 17.8916 9.38547 17.9349C9.49022 17.9781 9.60248 18.0002 9.71581 18H12.0505C12.1637 18.0002 12.2758 17.978 12.3804 17.9347C12.485 17.8914 12.58 17.8279 12.66 17.7478C12.74 17.6677 12.8033 17.5726 12.8464 17.4679C12.8895 17.3633 12.9115 17.2511 12.9112 17.1379V16.8998C15.0088 16.3862 16.8362 15.1018 18.0299 13.3022L18.7778 13.5006C19.3865 13.6585 20.0137 13.4573 20.5624 12.9272C21.1098 12.3969 21.5471 11.5433 21.7042 10.5075C21.8629 9.46833 21.7086 8.46342 21.3577 7.7007C21.0055 6.93798 20.4809 6.45358 19.8753 6.2798C19.6216 6.20673 19.3463 6.17991 19.1101 6.17307C18.6017 4.42297 17.5481 2.88081 16.1024 1.77109C14.6814 0.6802 12.9541 0.0624548 11.1635 0.00482076Z" fill="#C6D0FF" fillOpacity="0.5"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.8966 7.4542C14.1932 7.45456 14.4775 7.57256 14.6872 7.7823C14.8969 7.99203 15.0148 8.27639 15.0151 8.57297C15.0146 8.86952 14.8966 9.15379 14.6869 9.36349C14.4772 9.57319 14.1929 9.69122 13.8963 9.69173C13.5995 9.6918 13.3147 9.57401 13.1046 9.36423C12.8945 9.15445 12.7763 8.86985 12.7759 8.57297C12.776 8.42592 12.8051 8.28032 12.8614 8.1445C12.9177 8.00867 13.0003 7.88528 13.1043 7.78136C13.2084 7.67745 13.3319 7.59505 13.4678 7.53886C13.6037 7.48268 13.7493 7.45382 13.8963 7.45393L13.8966 7.4542ZM10.8835 7.4542C11.1047 7.45431 11.321 7.52001 11.5049 7.64299C11.6888 7.76598 11.8321 7.94073 11.9167 8.14515C12.0013 8.34957 12.0234 8.57448 11.9802 8.79146C11.937 9.00843 11.8304 9.20773 11.674 9.36415C11.5175 9.52056 11.3182 9.62708 11.1012 9.67024C10.8842 9.71339 10.6593 9.69124 10.4549 9.60659C10.2505 9.52194 10.0758 9.37859 9.95284 9.19466C9.8299 9.01073 9.76426 8.79447 9.7642 8.57324C9.76406 8.42621 9.79291 8.28059 9.84911 8.14473C9.90531 8.00886 9.98775 7.88541 10.0917 7.78145C10.1957 7.67748 10.3191 7.59504 10.455 7.53884C10.5909 7.48264 10.7365 7.45406 10.8835 7.4542ZM7.87123 7.4542C8.02023 7.45091 8.16838 7.47741 8.307 7.53215C8.44562 7.58689 8.57191 7.66877 8.67845 7.77298C8.785 7.8772 8.86965 8.00164 8.92744 8.13902C8.98524 8.27639 9.01501 8.42393 9.01501 8.57297C9.01501 8.722 8.98524 8.86954 8.92744 9.00691C8.86965 9.14429 8.785 9.26873 8.67845 9.37295C8.57191 9.47716 8.44562 9.55904 8.307 9.61378C8.16838 9.66852 8.02023 9.69502 7.87123 9.69173C7.57751 9.68713 7.29737 9.56723 7.09128 9.3579C6.8852 9.14856 6.76969 8.86658 6.76969 8.57283C6.76969 8.27907 6.8852 7.9971 7.09128 7.78776C7.29737 7.57843 7.57751 7.4588 7.87123 7.4542ZM10.8835 2.64746C7.60221 2.64746 4.95801 5.20463 4.95801 8.57269C4.95801 10.1904 5.56966 11.62 6.56609 12.669L6.21251 14.2541C6.09593 14.7757 6.45772 15.1265 6.92679 14.8655L8.47439 14.002C9.2348 14.3313 10.0549 14.5003 10.8835 14.4985C14.1659 14.4985 16.8085 11.9429 16.8085 8.57351C16.8085 5.20518 14.1659 2.64801 10.8835 2.64801V2.64746Z" fill="#C6D0FF" fillOpacity="0.5"/>
  </svg>
);

const SideNavIcon = ({ src, alt }: { src: string; alt: string }) => (
  <img src={src} alt={alt} className="shrink-0" />
);

const SideNav: FC<Props> = (props) => {
  const { isOpen, close, open } = useSideMenuStore();
  const { isTablet, isMobile } = useViewport();
  const { locale, locales, onSelectChange, isPending } =
    useLanguageSwticherHook();
  const scrollableRef = useRef<HTMLDivElement>(null);
  const swipeHandlers = useSwipeDown({
    onSwipeDown: close,
    threshold: 120,
    scrollableRef,
  });

  const openIntercom = useCallback(() => {
    showIntercom();
  }, []);

  useEffect(() => {
    if (isTablet || isMobile) {
      close();
    } else {
      open();
    }
  }, [isTablet, isMobile, close, open]);

  const disabledKeys = useMemo(
    () => (isPending ? routing.locales : []),
    [isPending]
  );

  // Desktop sidebar menu items
  const desktopMenuItems = useMemo(
    () => [
      { label: "Activities", icon: <SideNavIcon src="/icons/sidenav/activities.png" alt="Activities" />, href: "/activities" as const },
      { label: "Wheel", icon: <SideNavIcon src="/icons/sidenav/wheel.png" alt="Wheel" />, href: "/activities/wheel" as const },
      { label: "Store", icon: <SideNavIcon src="/icons/sidenav/store.png" alt="Store" />, href: "/activities/store" as const },
      { label: "Missions", icon: <SideNavIcon src="/icons/sidenav/missions.png" alt="Missions" />, href: "/activities/missions" as const },
      { label: "Casino", icon: <SideNavIcon src="/icons/sidenav/casino.png" alt="Casino" />, href: "/category/popular" as const },
      { label: "Live Casino", icon: <SideNavIcon src="/icons/sidenav/live-casino.png" alt="Live Casino" />, href: "/live-casino/all" as const },
      { label: "Sports", icon: <SideNavIcon src="/icons/sidenav/sports.png" alt="Sports" />, href: "/sports" as const },
      { label: "Live Betting", icon: <SideNavIcon src="/icons/sidenav/live-betting.png" alt="Live Betting" />, href: "/live-betting" as const },
      { label: "Mini Games", icon: <SideNavIcon src="/icons/sidenav/mini-games.png" alt="Mini Games" />, href: "/crash-games/all" as const },
      { label: "Promotions", icon: <SideNavIcon src="/icons/sidenav/promotions.png" alt="Promotions" />, href: "/promotions" as const },
    ],
    []
  );

  const bottomItems = useMemo(
    () => [
      {
        label: "Live Chat",
        icon: <LiveChatIcon />,
        onClick: openIntercom,
        variant: "outline" as const,
      },
    ],
    [openIntercom]
  );

  // Feature cards for mobile (2x2 grid)
  const featureCards = [
    { label: "Activities", icon: "/icons/sidenav/activities-mobile-expanded.png", href: "/activities", pos: { bottom: -1, right: 1.5 } },
    { label: "Store", icon: "/icons/sidenav/store-mobile-expanded.png", href: "/store", pos: { bottom: -4, right: -1 } },
    { label: "Wheel", icon: "/icons/sidenav/wheel-mobile-expanded.png", href: "/wheel", pos: { bottom: -3, right: -1.5 } },
    { label: "Missions", icon: "/icons/sidenav/missions-mobile-expanded.png", href: "/missions", pos: { bottom: -3, right: 0 } },
  ];

  // Game category items for mobile (list)
  const mobileGameItems = [
    { label: "Casino", icon: "/icons/sidenav/casino.png", href: "/category/popular" },
    { label: "Sports", icon: "/icons/sidenav/sports.png", href: "/sports" },
    { label: "Live Betting", icon: "/icons/sidenav/live-betting.png", href: "/live-betting" },
    { label: "Live Casino", icon: "/icons/sidenav/live-casino.png", href: "/live-casino/all" },
  ];

  // Desktop content
  const desktopContent = useMemo(
    () => (
      <div
        className={clsx(
          "flex flex-col pt-[68px] pb-5 z-10 gap-4 p-2 h-dvh overflow-y-auto no-scrollbar bg-card justify-between fixed transition-all duration-200",
          isOpen ? "w-[256px]" : "w-[58px] items-center"
        )}
      >
        <div className="flex flex-col gap-1 w-full">
          <Menu menu={{ items: desktopMenuItems }} />
        </div>

        <div className="flex flex-col gap-3 w-full">
          <SidenavLanguagePicker
            isOpen={isOpen}
            locale={locale}
            locales={locales}
            disabledKeys={disabledKeys}
            onSelectChange={onSelectChange}
          />
          <Menu menu={{ items: bottomItems }} variant="outline" />
        </div>
      </div>
    ),
    [isOpen, disabledKeys, locale, locales, onSelectChange, desktopMenuItems, bottomItems]
  );

  // Mobile content
  const mobileContent = (
    <div
      ref={scrollableRef}
      className="flex flex-col h-dvh bg-background overflow-y-auto no-scrollbar"
    >
      {/* Main scrollable content */}
      <div className="flex-1 p-3 flex flex-col gap-4">
        {/* Header: Logo + Close */}
        <div className="flex items-center justify-between">
          <Link onClick={() => close()} href="/" className="flex items-center">
            <img src="/logo.png" alt="Dreamzino" className="h-8 w-auto" />
          </Link>
          <button
            onClick={() => close()}
            className="w-[30px] h-[30px] rounded-full border border-secondary-divider flex items-center justify-center"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L9 9M9 1L1 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Feature cards 2x2 grid */}
        <div className="grid grid-cols-2 gap-3">
          {featureCards.map((card) => (
            <Link
              key={card.label}
              href={card.href as never}
              onClick={() => close()}
              className="sidenav-feature-card relative flex items-center h-[48px] px-3 rounded-xl bg-[rgba(148,155,187,0.05)] overflow-hidden"
            >
              <span className="font-montserrat font-semibold text-[12.8px] text-text-primary relative">{card.label}</span>
              <img
                src={card.icon}
                alt={card.label}
                className="absolute drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]"
                style={{ bottom: card.pos.bottom, right: card.pos.right }}
              />
            </Link>
          ))}
        </div>

        {/* Promo banner */}
        <Link
          href={"/promotions" as never}
          onClick={() => close()}
          className="relative flex items-center h-[64px] rounded-2xl overflow-hidden"
        >
          <img src="/icons/sidenav/promo-bonus-background.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 w-[70.3%]" style={{ background: 'radial-gradient(90.6% 172.79% at 29.08% 35.28%, #151822 51.97%, rgba(21, 24, 34, 0) 71.34%)' }} />
          <img src="/icons/sidenav/promo-right-corner.png" alt="" className="absolute right-[1px] top-0 h-full object-contain" />
          <span className="relative font-montserrat font-semibold text-[14px] leading-[21px] text-white px-4">$1500 Friday Bonus</span>
        </Link>

        {/* Game categories list */}
        <div className="flex flex-col gap-2">
          {mobileGameItems.map((item) => (
            <Link
              key={item.label}
              href={item.href as never}
              onClick={() => close()}
              className="flex items-center gap-3 h-[48px] px-4 rounded-xl bg-card"
            >
              <img src={item.icon} alt={item.label} className="w-[22px] h-[22px] shrink-0" />
              <span className="font-montserrat font-semibold text-[14px] text-text-primary">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom fixed section */}
      <div className="p-3 flex flex-col gap-3">
        {/* English + Support row */}
        <div className="flex gap-3">
          {(() => {
            const currentLocale = locales.find((item) => item.key === locale);
            return (
              <button className="flex-1 h-[42px] rounded-full border border-secondary-stroke bg-[#151822] flex items-center justify-center gap-2">
                {currentLocale && (
                  <Image
                    className="w-[18px] h-[18px] rounded-full object-cover"
                    src={currentLocale.flag}
                    width={18}
                    height={18}
                    alt="Flag"
                  />
                )}
                <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
                  {currentLocale?.label ?? "English"}
                </span>
              </button>
            );
          })()}
          <button
            onClick={openIntercom}
            className="flex-1 h-[42px] rounded-full border border-secondary-stroke bg-[#151822] flex items-center justify-center gap-2"
          >
            <LiveChatIcon />
            <span className="font-montserrat font-semibold text-[12.8px] text-secondary">Support</span>
          </button>
        </div>

      </div>

      {/* Get The App bar - full width */}
      <div className="flex items-center justify-between px-3 py-3 border-t border-secondary-stroke bg-[rgba(148,155,187,0.05)]">
        <div className="flex items-center gap-3">
          <div className="w-[38px] h-[38px] rounded-lg bg-card-light flex items-center justify-center font-alexandria font-bold text-[22px] text-white shrink-0">
            D
          </div>
          <div className="flex flex-col">
            <span className="font-montserrat font-semibold text-[14px] text-white">Get The App</span>
            <span className="font-montserrat font-semibold text-[10px] text-text-secondary">Better Experience</span>
          </div>
        </div>
        <button className="h-[38px] px-4 rounded-full bg-primary font-montserrat font-semibold text-[12.8px] text-white shrink-0 shadow-[0_0_27.4px_rgba(39,65,193,1),0_4px_4px_rgba(0,0,0,0.25)]">
          View
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:block">{desktopContent}</div>
      {(isTablet || isMobile) && (
        <Drawer
          placement="left"
          size="xs"
          onClose={() => close()}
          isOpen={isOpen}
          hideCloseButton={true}
          className="bg-background rounded-none border-0 shadow-none"
        >
          <DrawerContent className="p-0 !bg-[#0C0D12] !rounded-tr-[32px]">
            <div
              onTouchStart={swipeHandlers.onTouchStart}
              onTouchEnd={swipeHandlers.onTouchEnd}
            >
              {mobileContent}
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};

export default SideNav;
