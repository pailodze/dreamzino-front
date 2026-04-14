'use client';

import Image from 'next/image';
import {FC, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {useSwipeHorizontal} from '@/shared/hooks/use-swipe-horizontal/use-swipe-horizontal.hook';
import {useTranslations} from 'next-intl';

const TABLE_CHARACTER_IMAGES: Record<string, string> = {
    bronze: "/images/vip/cards/novice-character.png",
    silver: "/images/vip/cards/legend-character 17.03.55.png",
    gold: "/images/vip/cards/grand-character.png",
    platinum: "/images/vip/cards/supreme-legend.png",
    diamond: "/images/vip/cards/calestial-legend.png",
};

const ACTIVE_TABLE_CHARACTER_IMAGES: Partial<Record<string, string>> = {
    bronze: "/images/vip/cards/novice-active.png",
    silver: "/images/vip/cards/legend-active.png",
    gold: "/images/vip/cards/grand-active.png",
    platinum: "/images/vip/cards/supreme-active.png",
    diamond: "/images/vip/cards/calestial-active.png",
};

const getRankImage = (rankId: string, fallback: string, isActive = false) => {
    if (isActive && ACTIVE_TABLE_CHARACTER_IMAGES[rankId]) {
        return ACTIVE_TABLE_CHARACTER_IMAGES[rankId]!;
    }

    return TABLE_CHARACTER_IMAGES[rankId] ?? fallback;
}

interface BonusType {
    id: string;
    emoji: string;
    label: string;
    labelKey: string;
    imageSrc?: string;
}

interface Rank {
    id: string;
    name: string;
    level: string;
    levelKey: string;
    color: string;
    imageSrc: string;
    orbImage: string;
}

interface Props {
    bonusTypes: BonusType[];
    ranks: Rank[];
    availabilityMatrix: Record<string, Record<string, boolean>>;
    activeRankIndex: number;
    isLoggedIn: boolean;
}

const BonusTableClient: FC<Props> = ({
                                         bonusTypes,
                                         ranks,
                                         availabilityMatrix,
                                         activeRankIndex,
                                         isLoggedIn,
                                     }) => {
    const t = useTranslations('vipClub');

    // Reorder ranks array so user's current rank is at index 0

    const reorderedRanks = isLoggedIn
        ? [ranks[activeRankIndex], ...ranks.filter((_, idx) => idx !== activeRankIndex)]
        : ranks;

    // Update activeRankIndex to 0 when logged in (since user's rank is now at index 0)
    const adjustedActiveRankIndex = isLoggedIn ? 0 : activeRankIndex;

    const otherRankIndices = reorderedRanks
        .map((_, idx) => idx)
        .filter((idx) => idx !== adjustedActiveRankIndex);

    const [otherIndexPos, setOtherIndexPos] = useState(() => {
        const defaultCompareIndex = (adjustedActiveRankIndex + 1) % reorderedRanks.length;
        const pos = otherRankIndices.indexOf(defaultCompareIndex);
        return pos === -1 ? 0 : pos;
    });

    const [direction, setDirection] = useState(0);

    const activeRank = reorderedRanks[adjustedActiveRankIndex];
    const compareRank =
        reorderedRanks[otherRankIndices[otherIndexPos] ?? otherRankIndices[0] ?? adjustedActiveRankIndex];

    const isAtStart = otherIndexPos === 0;
    const isAtEnd = otherIndexPos === otherRankIndices.length - 1;

    const handlePrevRank = () => {
        if (!otherRankIndices.length || isAtStart) return;
        setDirection(-1); // new content comes from left
        setOtherIndexPos((prev) => prev - 1);
    };

    const handleNextRank = () => {
        if (!otherRankIndices.length || isAtEnd) return;
        setDirection(1); // new content comes from right
        setOtherIndexPos((prev) => prev + 1);
    };

    const swipeHandlers = useSwipeHorizontal({
        onSwipeLeft: handleNextRank,
        onSwipeRight: handlePrevRank,
        threshold: 50,
    });

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            x: direction > 0 ? -100 : 100,
            opacity: 0
        })
    };

    return (
        <>
            {/* Desktop table */}
            <div className="hidden lg:block w-full">
                <table className="w-full border-collapse">
                    <thead className="bg-[#363443] rounded-t-[12px]">
                    <tr>
                        <th
                            className="px-6 font-gilroy py-2 text-left sticky left-0 z-10 bg-[#363443] align-bottom"
                            style={{
                                borderRadius: '12px 0 0 0',
                            }}
                        >
                            <div className="flex flex-col gap-0.5 justify-end h-full">
                                <p className="font-gilroy font-medium text-lg leading-5 text-white">
                                    {t('bonusType')}
                                </p>
                                <p className="font-gilroy font-medium text-xs leading-5 text-[#c2c5d6]">
                                    {t('points')}
                                </p>
                            </div>
                        </th>

                        {reorderedRanks.map((rank, index) => {
                            const isActiveRank = index === adjustedActiveRankIndex && isLoggedIn;
                            const rankImage = getRankImage(rank.id, rank.imageSrc, isActiveRank);
                            return (
                                <th
                                    key={rank.id}
                                    className={`px-6 py-2 text-center h-[132px] ${isActiveRank ? 'bg-[#4a433d]' : 'bg-[#363443]'}`}
                                    style={{
                                        borderRadius: index === reorderedRanks.length - 1 ? '0 12px 0 0' : '0',
                                        borderBottom: '1px solid rgba(0,0,0,0.1)',
                                    }}
                                >
                                    <div className="flex flex-col items-center gap-1">
                                        <div
                                            className="h-[70px] w-full relative flex items-end justify-center overflow-visible">
                                            <div className="relative w-[130px] h-[194px] top-[50px] -mt-[31px]">
                                                <Image
                                                    src={rankImage}
                                                    alt={rank.name}
                                                    width={130}
                                                    height={194}
                                                    className="object-contain w-full h-full"
                                                    style={{objectPosition: 'bottom center'}}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-0.5 items-center text-center relative z-10">
                                            <p className="font-gilroy font-semibold text-[20px] leading-5 text-white">
                                                {rank.name}
                                            </p>
                                            <p className="font-gilroy font-medium text-base leading-5 text-[#c2c5d6]">
                                                {t(rank.levelKey as any)}{index === adjustedActiveRankIndex && isLoggedIn ? ` ${t('you')}` : ''}
                                            </p>
                                        </div>
                                    </div>
                                </th>
                            )
                        })}
                    </tr>
                    </thead>

                    <tbody className="bg-elevation">
                    {bonusTypes.map((bonus, rowIndex) => (
                        <tr
                            key={bonus.id}
                        >
                            <td
                                className="px-6 py-6 sticky left-0 z-10 bg-elevation"
                                style={{
                                    borderRadius: rowIndex === bonusTypes.length - 1 ? '0 0 0 12px' : '0',
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    {bonus.imageSrc && (
                                        <Image
                                            src={bonus.imageSrc}
                                            alt={t(bonus.labelKey as any)}
                                            width={72}
                                            height={72}
                                            className="w-9 h-9"
                                        />
                                    )}
                                    <span
                                        className="text-white font-gilroy"
                                        style={{
                                            fontSize: '16px',
                                            lineHeight: '24px',
                                        }}
                                    >
                      {t(bonus.labelKey as any)}
                    </span>
                                </div>
                            </td>

                            {reorderedRanks.map((rank, cellIndex) => (
                                <td
                                    key={`${bonus.id}-${rank.id}`}
                                    className={`px-6 py-6 text-center ${cellIndex === adjustedActiveRankIndex && isLoggedIn ? 'bg-[rgba(251,206,4,0.1)]' : ''}`}
                                    style={{
                                        borderRadius:
                                            rowIndex === bonusTypes.length - 1 && cellIndex === reorderedRanks.length - 1
                                                ? '0 0 12px 0'
                                                : '0',
                                    }}
                                >
                                    {availabilityMatrix[bonus.id][rank.id] ? (
                                        <div className="flex items-center justify-center">
                                            <div className="w-9 h-9">
                                                <Image
                                                    src={rank.orbImage}
                                                    alt=""
                                                    width={36}
                                                    height={36}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <span
                                            className="text-white font-gilroy"
                                            style={{
                                                fontSize: '14px',
                                                lineHeight: '18px',
                                            }}
                                        >
                        ---
                      </span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile: sticky active rank + one comparable rank, both with icons in header */}
            <div
                className="block lg:hidden w-full relative"
                onTouchStart={swipeHandlers.onTouchStart}
                onTouchEnd={swipeHandlers.onTouchEnd}
            >
                <table className="w-full border-collapse">
                    <thead className="bg-[#363443] rounded-t-[12px] h-[75px]">
                    <tr>
                        <th
                            className="w-[33%] px-2 py-2 text-left align-bottom bg-[#363443]"
                            style={{
                                borderRadius: '12px 0 0 0',
                            }}
                        >
                            <div className="flex flex-col gap-0.5 justify-end h-full">
                                <p className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">
                                    {t('bonusType')}
                                </p>
                                <p className="font-gilroy font-medium text-[11px] leading-5 text-[#c2c5d6]">
                                    {t('points')}
                                </p>
                            </div>
                        </th>
                        {/* Active rank column – same layout as desktop, just smaller */}
                        <th className={`w-[27%] px-2 py-2 text-center align-middle ${isLoggedIn ? 'bg-[#4a433d]' : 'bg-[#363443]'} relative overflow-visible`}>
                            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[72px] h-[109px] pointer-events-none">
                                <Image
                                    src={getRankImage(activeRank.id, activeRank.imageSrc, isLoggedIn)}
                                    alt={activeRank.name}
                                    width={72}
                                    height={109}
                                    className="object-contain w-[72px] h-[109px]"
                                />
                            </div>
                            <div className="flex flex-col items-center gap-0.5 relative z-10">
                                <p className="font-gilroy font-semibold text-base leading-5 text-white">
                                    {activeRank.name}
                                </p>
                                <p className="font-gilroy font-medium text-[11px] leading-5 text-[#c2c5d6]">
                                    {t(activeRank.levelKey as any)}{isLoggedIn ? ` ${t('you')}` : ''}
                                </p>
                            </div>
                        </th>
                        {/* Changing rank column – arrows live in the icon container */}
                        <th
                            className="px-2 py-2 text-center align-middle bg-[#363443] relative overflow-visible"
                        >
                            <AnimatePresence initial={false} custom={direction} mode="wait">
                                <motion.div
                                    key={otherIndexPos}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        duration: 0.15,
                                        ease: [0.25, 0.1, 0.25, 1]
                                    }}
                                    className="absolute left-1/2 !-translate-x-1/2 bottom-0 w-[72px] h-[109px] pointer-events-none"
                                >
                                    <Image
                                        src={getRankImage(compareRank.id, compareRank.imageSrc)}
                                        alt={compareRank.name}
                                        width={72}
                                        height={109}
                                        className="object-contain w-[72px] h-[109px]"
                                    />
                                </motion.div>
                            </AnimatePresence>
                            <div className="flex items-center justify-center relative z-10">
                                <button
                                    type="button"
                                    onClick={handlePrevRank}
                                    disabled={isAtStart}
                                    className={`w-6 h-6 flex items-center justify-center rounded-md bg-white/10 ${isAtStart ? 'opacity-30 cursor-not-allowed' : ''}`}
                                >
                                    <Image
                                        src="/images/vip/table/left-arrow.svg"
                                        alt="Previous rank"
                                        width={20}
                                        height={20}
                                    />
                                </button>
                                <AnimatePresence initial={false} custom={direction} mode="wait">
                                    <motion.div
                                        key={otherIndexPos}
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            duration: 0.15,
                                            ease: [0.25, 0.1, 0.25, 1]
                                        }}
                                        className="flex flex-col items-center gap-0.5 px-2"
                                    >
                                        <p className="font-gilroy font-semibold text-base leading-5 text-white">
                                            {compareRank.name}
                                        </p>
                                        <p className="font-gilroy font-medium text-[11px] leading-5 text-[#c2c5d6]">
                                            {t(compareRank.levelKey as any)}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>
                                <button
                                    type="button"
                                    onClick={handleNextRank}
                                    disabled={isAtEnd}
                                    className={`w-6 h-6 flex items-center justify-center rounded-md bg-white/10 ${isAtEnd ? 'opacity-30 cursor-not-allowed' : ''}`}
                                >
                                    <Image
                                        src="/images/vip/table/right-arrow.svg"
                                        alt="Next rank"
                                        width={20}
                                        height={20}
                                    />
                                </button>
                            </div>
                        </th>
                    </tr>
                    </thead>
                    <tbody className="bg-elevation">
                    {bonusTypes.map((bonus, rowIndex) => (
                        <tr
                            key={bonus.id}
                        >
                            <td
                                className="px-3 py-3 bg-elevation"
                                style={{
                                    borderRadius: rowIndex === bonusTypes.length - 1 ? '0 0 0 12px' : '0',
                                }}
                            >
                                <div className="flex items-center gap-2">
                                    {bonus.imageSrc && (
                                        <Image
                                            src={bonus.imageSrc}
                                            alt={t(bonus.labelKey as any)}
                                            width={28}
                                            height={28}
                                            className="w-7 h-7"
                                        />
                                    )}
                                    <span
                                        className="text-white text-[14px] font-gilroy leading-[18px]"
                                    >
                      {t(bonus.labelKey as any)}
                    </span>
                                </div>
                            </td>
                            <td className={`px-3 py-3.5 text-center ${isLoggedIn ? 'bg-[rgba(251,206,4,0.1)]' : ''}`}>
                                {availabilityMatrix[bonus.id][activeRank.id] ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-6 h-6">
                                            <Image
                                                src={activeRank.orbImage}
                                                alt=""
                                                width={24}
                                                height={24}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <span className="text-white font-gilroy text-sm">
                      ---
                    </span>
                                )}
                            </td>
                            <td
                                className="px-3 py-3.5 text-center relative overflow-hidden"
                            >
                                <AnimatePresence initial={false} custom={direction} mode="wait">
                                    <motion.div
                                        key={`${bonus.id}-${otherIndexPos}`}
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            duration: 0.15,
                                            ease: [0.25, 0.1, 0.25, 1]
                                        }}
                                    >
                                        {availabilityMatrix[bonus.id][compareRank.id] ? (
                                            <div className="flex items-center justify-center">
                                                <div className="w-6 h-6">
                                                    <Image
                                                        src={compareRank.orbImage}
                                                        alt=""
                                                        width={24}
                                                        height={24}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <span className="text-white font-gilroy text-sm">
                          ---
                        </span>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default BonusTableClient;
