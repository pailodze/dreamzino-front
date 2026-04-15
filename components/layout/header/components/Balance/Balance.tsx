"use client";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { Skeleton } from "@heroui/skeleton";
import ChevronDownIcon from "@/components/ui/icons/ChevronDownIcon";
import BalancesList from "./components/BalancesList";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { toKebabCase } from "@/lib/to-kebab-case";
import { formatNumber } from "@/lib/format-number";
import { usePathname } from "@/i18n/navigation";
import useAuthStore from "@/store/auth";
import useBalanceStore from "@/store/balance";

const EyeIcon = ({ hidden = false }: { hidden?: boolean }) => (
  <svg
    width="16"
    height="10"
    viewBox="0 0 16 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M1 5C1 5 3.5 1 8 1C12.5 1 15 5 15 5C15 5 12.5 9 8 9C3.5 9 1 5 1 5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
    {hidden && (
      <path
        d="M2 1L14 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const Balance: FC = () => {
  const { user, fetchUser } = useAuthStore();
  const { balances, isLoading, fetchBalances } = useBalanceStore();
  const activeCryptoCurrency = user?.activeCryptoCurrency ?? "";
  const isFrozen = user?.frozen || user?.selfExcluded;

  const [selectedBalanceName, setSelectedBalanceName] =
    useState(activeCryptoCurrency);
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const prevPathnameRef = useRef<string>("");
  const pathname = usePathname();
  const isInGame = pathname.startsWith("/game/");
  const isSportsbook = pathname.startsWith("/sportsbook");
  const { open } = useDialog();

  useEffect(() => {
    const wasInGame = prevPathnameRef.current.startsWith("/game/");
    if (wasInGame && !isInGame) fetchBalances();
    prevPathnameRef.current = pathname;
  }, [pathname, isInGame, fetchBalances]);

  useEffect(() => {
    if (activeCryptoCurrency) setSelectedBalanceName(activeCryptoCurrency);
  }, [activeCryptoCurrency]);

  const selectedBalance = useMemo(
    () => balances?.find((b) => b.name === selectedBalanceName),
    [balances, selectedBalanceName],
  );
  const imageSrc = useMemo(
    () => `/icons/crypto/${toKebabCase(selectedBalanceName)}.svg`,
    [selectedBalanceName],
  );

  const onDeposit = () => {
    setIsOpen(false);
    open(DialogsEnum.DepositDialog, {});
  };

  const balanceLabel = isInGame
    ? "In Game"
    : isSportsbook
      ? `$${formatNumber(selectedBalance?.usdEquivalent ?? 0, "1.2-2")}`
      : formatNumber(
          selectedBalance?.balance ?? 0,
          selectedBalance?.digitsInfo,
        );

  if (isFrozen) return null;

  return (
    <div className="flex items-center h-[34px] pl-3 pr-1 gap-3 bg-[#1F2432] rounded-full">
      <button
        type="button"
        onClick={() => setIsHidden((v) => !v)}
        className="flex items-center justify-center w-4 h-4 text-[#C6D0FF]"
        aria-label={isHidden ? "Show balance" : "Hide balance"}
      >
        <EyeIcon hidden={isHidden} />
      </button>
      <div ref={triggerRef} className="flex items-center gap-1.5">
        {isLoading ? (
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent w-16 h-[18px] rounded-[4px]" />
        ) : (
          <>
            <Image
              width={16}
              height={16}
              src={imageSrc}
              alt={`${activeCryptoCurrency} icon`}
            />
            <span className="font-montserrat font-semibold text-[14px] leading-[21px] text-white whitespace-nowrap">
              {isHidden ? "••••" : balanceLabel}
            </span>
          </>
        )}
      </div>
      <button
        type="button"
        onClick={onDeposit}
        className="h-[26px] px-3 rounded-full bg-[#4666FF] hover:bg-[#5A78FF] transition-colors font-montserrat font-semibold text-[12.8px] leading-[18px] text-white"
      >
        Deposit
      </button>
    </div>
  );
};

export default Balance;
