"use client";
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet";
import { usePathname } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format-number";
import { toKebabCase } from "@/lib/to-kebab-case";
import useAuthStore from "@/store/auth";
import useBalanceStore from "@/store/balance";
import { Skeleton } from "@heroui/skeleton";
import Image from "next/image";
import { FC, useEffect, useRef, useState } from "react";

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
  const { user } = useAuthStore();
  const { balance, isLoading, fetchBalance } = useBalanceStore();
  const activeCryptoCurrency = user?.activeCryptoCurrency ?? "";
  const isFrozen = user?.frozen || user?.selfExcluded;

  const [isHidden, setIsHidden] = useState(false);
  const prevPathnameRef = useRef<string>("");
  const pathname = usePathname();
  const isInGame = pathname.startsWith("/game/");
  const openWallet = useOpenWallet();

  useEffect(() => {
    const wasInGame = prevPathnameRef.current.startsWith("/game/");
    if (wasInGame && !isInGame) fetchBalance();
    prevPathnameRef.current = pathname;
  }, [pathname, isInGame, fetchBalance]);

  const iconCurrency = balance?.name ?? activeCryptoCurrency;
  const imageSrc = `/icons/crypto/${toKebabCase(iconCurrency)}.svg`;

  const onDeposit = () => openWallet({ tab: "deposit" });
  const onWithdraw = () => openWallet({ tab: "withdraw" });

  const balanceLabel = isInGame
    ? "In Game"
    : formatNumber(balance?.balance ?? 0, balance?.digitsInfo);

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
      <div className="flex items-center gap-1.5">
        {isLoading ? (
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent w-16 h-[18px] rounded-[4px]" />
        ) : (
          <>
            <Image
              width={16}
              height={16}
              src={imageSrc}
              alt={`${iconCurrency} icon`}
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
      <button
        type="button"
        onClick={onWithdraw}
        className="h-[26px] px-3 rounded-full bg-[#FFFFFF14] hover:bg-[#FFFFFF1F] transition-colors font-montserrat font-semibold text-[12.8px] leading-[18px] text-[#C6D0FF] hidden lg:block"
      >
        Withdraw
      </button>
    </div>
  );
};

export default Balance;
