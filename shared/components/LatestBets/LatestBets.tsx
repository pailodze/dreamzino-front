'use client'

import Image from "next/image";
import { ILatestBet } from "@/shared/types/interfaces/latest-bet.interface";
import { FC, useEffect, useState } from "react";
import { useWebsocket } from "@/shared/hooks/use-websocket/use-websocket";
import { formatNumber } from "@/shared/helpers/format-number";
import { formatCurrency } from "@/shared/helpers/format-currency";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
// import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import useAuthStore from "@/shared/stores/auth.store";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useTranslations } from "next-intl";

dayjs.extend(utc);

interface Props {
  latestBets: ILatestBet[];
}

const LatestBets: FC<Props> = (props) => {
  // const searchParams = useSearchParams();
  const router = useRouter();
  const { subscribeEvent, addListener } = useWebsocket();
  const isAuthorized = useAuthStore((state) => state.isAuthorized);
  const { open } = useDialog();
  const t = useTranslations('games');
  // Filter out missed bets (winAmountInUsd <= 0)
  const [latestBets, setLatestBets] = useState(props.latestBets.filter(bet => bet.winAmountInUsd > 0));

  const handleRowClick = (gameSlug: string) => {
    if (!isAuthorized) {
      open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
      return;
    }
    router.push(`/game/${gameSlug}`);
  };

  // Derive activeTab from query params - single source of truth
  // const betTypeParam = searchParams.get('betType');
  // const activeTab: 'live' | 'highRoller' = betTypeParam === 'HIGH_ROLLER' ? 'highRoller' : 'live';

  const getBetTime = (bet: ILatestBet) => {
    const raw = (bet as any)?.createdAt;
    if (!raw) return '--:--';

    const parsed = dayjs.utc(raw);
    if (!parsed.isValid()) return '--:--';

    return parsed.format('hh:mm A');
  };

  useEffect(() => {
    setLatestBets(props.latestBets.filter(bet => bet.winAmountInUsd > 0));
  }, [props.latestBets]);

  useEffect(() => {
    subscribeEvent('SUBSCRIBE', 'LATEST_BETS');
  }, [subscribeEvent]);

  useEffect(() => {
    addListener({
      id: 1,
      action: 'LATEST_BETS',
      update: (data) => {
        const newBet: ILatestBet = data.data;

        // Skip missed bets (winAmountInUsd <= 0)
        if (newBet.winAmountInUsd <= 0) return;

        // Only show NORMAL (live) bets
        // const currentBetType = activeTab === 'highRoller' ? 'HIGH_ROLLER' : 'NORMAL';
        if (newBet.betType === 'NORMAL') {
          setLatestBets((prevState) => {
            const values = [...prevState];
            values.pop();
            values.unshift(newBet);
            return values;
          });
        }
      },
    });
  }, [addListener]);

  return (
      <div className="flex-1 rounded-[8px] transparent overflow-hidden flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 px-5 py-3 rounded-b-[8px] bg-elevation">
          <div className="col-span-4 md:col-span-3 text-white text-[12px] font-medium">{t('game')}</div>
          <div className="col-span-3 md:col-span-2 text-white text-[12px] font-medium">{t('player')}</div>
          <div className="hidden md:block md:col-span-2 text-white text-[12px] font-medium text-center">{t('time')}</div>
          <div className="hidden md:block md:col-span-2 text-white text-[12px] font-medium text-center">{t('bet')}</div>
          <div className="col-span-3 md:col-span-2 text-white text-[12px] font-medium text-right md:text-center">{t('multiplier')}</div>
          <div className="col-span-2 md:col-span-1 text-white text-[12px] font-medium text-right">
            <span className="md:hidden">{t('profit')}</span>
            <span className="hidden md:inline">{t('pay')}</span>
          </div>
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-hidden">
          {latestBets.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500 text-[14px]">
              {t('noBetsYet')}
            </div>
          ) : (
            <AnimatePresence initial={false} mode="popLayout">
              {latestBets.slice(0, 7).map((bet, index) => (
                <motion.div
                  key={bet.id}
                  layout
                  initial={{ opacity: 0, y: -40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.25, 0.1, 0.25, 1],
                    layout: { duration: 0.3, ease: "easeInOut" }
                  }}
                  onClick={() => handleRowClick(bet.game.slug)}
                  className={clsx(
                    'grid grid-cols-12 gap-2 px-5 py-3 cursor-pointer hover:bg-[#FFFFFF14] transition-colors',
                    index % 2 === 0
                      ? 'bg-elevation-dark'
                      : 'bg-elevation ',
                  )}
                >
                  {/* Game */}
                  <div className="col-span-4 md:col-span-3 flex items-center gap-2 min-w-0">
                    <Image
                      src={bet.game.image}
                      alt={bet.game.name || 'Game'}
                      width={24}
                      height={24}
                      className="object-cover w-6 h-[32px] border-1 border-components-white rounded-[6px] flex-shrink-0 bg-[#333333]"
                    />
                    <span className="text-white text-[13px] truncate">
                      {bet.game?.name || 'Unknown Game'}
                    </span>
                  </div>

                  {/* Player */}
                  <div className="col-span-3 md:col-span-2 flex items-center min-w-0">
                    <span className="text-white text-[13px] truncate">
                      {bet.username || 'Guest'}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="hidden md:flex md:col-span-2 items-center justify-center">
                    <span className="text-gray-300 text-[13px]">
                      {getBetTime(bet)}
                    </span>
                  </div>

                  {/* Bet */}
                  <div className="hidden md:flex md:col-span-2 items-center justify-center">
                    <span className="text-white text-[13px]">
                      ${formatNumber(bet.betAmountInUsd, '1.2-2')}
                    </span>
                  </div>

                  {/* Multiplier */}
                  <div className="col-span-3 md:col-span-2 flex items-center justify-center md:justify-center">
                    <span className="text-gray-300 text-[13px]">
                      x{formatNumber(bet.multiplier / 100, '1.2-2')}
                    </span>
                  </div>

                  {/* Pay */}
                  <div className="col-span-2 md:col-span-1 flex items-center justify-end">
                    <span className="text-[#26C779] text-[13px] font-semibold">
                      {formatCurrency(bet.winAmountInUsd, 'USD', 'en-US', '1.0-0')}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

  );
};

export default LatestBets;