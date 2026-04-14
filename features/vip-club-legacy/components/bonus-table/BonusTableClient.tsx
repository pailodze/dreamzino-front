'use client';

import Image from 'next/image';
import { FC, useState } from 'react';

interface BonusType {
  id: string;
  emoji: string;
  label: string;
  imageSrc?: string;
}

interface Rank {
  id: string;
  name: string;
  color: string;
  imageSrc: string;
}

interface Props {
  bonusTypes: BonusType[];
  ranks: Rank[];
  availabilityMatrix: Record<string, Record<string, boolean>>;
  activeRankIndex: number;
}

const BonusTableClient: FC<Props> = ({
  bonusTypes,
  ranks,
  availabilityMatrix,
  activeRankIndex,
}) => {
  const otherRankIndices = ranks
    .map((_, idx) => idx)
    .filter((idx) => idx !== activeRankIndex);

  const [otherIndexPos, setOtherIndexPos] = useState(() => {
    const defaultCompareIndex = (activeRankIndex + 1) % ranks.length;
    const pos = otherRankIndices.indexOf(defaultCompareIndex);
    return pos === -1 ? 0 : pos;
  });

  const activeRank = ranks[activeRankIndex];
  const compareRank =
    ranks[otherRankIndices[otherIndexPos] ?? otherRankIndices[0] ?? activeRankIndex];

  const isAtStart = otherIndexPos === 0;
  const isAtEnd = otherIndexPos === otherRankIndices.length - 1;

  const handlePrevRank = () => {
    if (!otherRankIndices.length || isAtStart) return;
    setOtherIndexPos((prev) => prev - 1);
  };

  const handleNextRank = () => {
    if (!otherRankIndices.length || isAtEnd) return;
    setOtherIndexPos((prev) => prev + 1);
  };

  return (
    <>
      {/* Desktop table */}
      <div className="hidden lg:block w-full">
        <table className="w-full border-collapse">
          <thead className="bg-white/10 backdrop-blur-[10px] border-b border-black/10 rounded-t-[12px]">
            <tr>
              <th
                className="px-6 font-gilroy py-6 text-left sticky left-0 z-10 bg-white/10 backdrop-blur-[10px]"
                style={{
                  borderRadius: '12px 0 0 0',
                  
                  fontSize: '18px',
                  lineHeight: '24px',
                  color: '#FFFFFF',
                }}
              >
                Bonus type
              </th>

              {ranks.map((rank, index) => (
                <th
                  key={rank.id}
                  className={`px-6 py-6 text-center h-[88px] border-l border-black/10 first:border-l-0 backdrop-blur-[10px] ${
                    index === activeRankIndex ? 'bg-white/20' : 'bg-white/10'
                  }`}
                  style={{
                    borderRadius: index === ranks.length - 1 ? '0 12px 0 0' : '0',
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-[80px] h-[70px] flex items-center justify-center">
                      <Image
                        src={rank.imageSrc}
                        alt={rank.name}
                        width={80}
                        height={70}
                        className="object-contain"
                      />
                    </div>
                    <div className="flex font-gilroy flex-col items-center gap-0.5">
                      <span
                        className="text-white"
                        style={{
                          fontSize: '18px',
                          lineHeight: '22px',
                        }}
                      >
                        {rank.name}
                      </span>
                      {index === activeRankIndex && (
                        <span
                          className="text-white/80 text-[12px] font-gilroy leading-[14px] font-medium text-center"
                        >
                          (You)
                        </span>
                      )}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {bonusTypes.map((bonus, rowIndex) => (
              <tr
                key={bonus.id}
                className={`bg-white/10 backdrop-blur-[10px] border-b border-black/10 ${
                  rowIndex === bonusTypes.length - 1 ? 'last:border-b-0' : ''
                }`}
              >
                <td
                  className="px-6 py-6 sticky left-0 z-10"
                  style={{
                    borderRadius: rowIndex === bonusTypes.length - 1 ? '0 0 0 12px' : '0',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center">
                      {bonus.imageSrc && (
                        <Image
                          src={bonus.imageSrc}
                          alt={bonus.label}
                          width={32}
                          height={32}
                          className="object-contain"
                        />
                      )}
                    </div>
                    <span
                      className="text-white font-gilroy"
                      style={{
                        fontSize: '16px',
                        lineHeight: '24px',
                      }}
                    >
                      {bonus.label}
                    </span>
                  </div>
                </td>

                {ranks.map((rank, cellIndex) => (
                  <td
                    key={`${bonus.id}-${rank.id}`}
                    className={`px-6 py-6 text-center border-l border-black/10 first:border-l-0 ${
                      cellIndex === activeRankIndex
                        ? 'bg-white/20 backdrop-blur-[10px]'
                        : 'bg-transparent'
                    }`}
                    style={{
                      borderRadius:
                        rowIndex === bonusTypes.length - 1 && cellIndex === ranks.length - 1
                          ? '0 0 12px 0'
                          : '0',
                    }}
                  >
                    {availabilityMatrix[bonus.id][rank.id] ? (
                      <div className="flex items-center justify-center">
                        <span
                          className="text-2xl"
                          style={{ color: rank.color }}
                        >
                          ★
                        </span>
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
      <div className="block lg:hidden w-full">
        <table className="w-full border-collapse">
          <thead className="bg-white/20 backdrop-blur-[10px] border-b border-black/10 rounded-t-[12px]">
            <tr>
              <th
                className="px-3 py-3 text-left text-white font-gilroy align-middle"
                style={{
                  fontSize: '16px',
                  lineHeight: '20px',
                  borderRadius: '12px 0 0 0',
                }}
              >
                Bonus type
              </th>
              {/* Active rank column – same layout as desktop, just smaller */}
              <th className="px-2 py-3 text-center align-middle bg-white/20 backdrop-blur-[10px]">
                <div className="flex flex-col items-center gap-1 min-w-[80px]">
                  <div className="w-[32px] h-[36px] flex items-center justify-center">
                    <Image
                      src={activeRank.imageSrc}
                      alt={activeRank.name}
                      width={32}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <span
                      className="text-white text-[14px] font-gilroy leading-[18px]"
                    >
                      {activeRank.name}
                    </span>
                    <span
                      className="text-white/80 text-[12px] font-gilroy leading-[16px]"
                    >
                      (You)
                    </span>
                  </div>
                </div>
              </th>
              {/* Changing rank column – arrows live in the icon container */}
              <th
                className="px-2 py-3 text-center align-middle bg-white/10 backdrop-blur-[10px]"
                style={{ borderRadius: '0 12px 0 0' }}
              >
                <div className="flex flex-col items-center gap-1 mt-[-6px]">
                  <div className="flex items-center gap-2">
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
                    <div className="w-[32px] h-[36px] mt-[-10px] flex items-center justify-center">
                      <Image
                        src={compareRank.imageSrc}
                        alt={compareRank.name}
                        width={32}
                        height={36}
                        className="object-contain"
                      />
                    </div>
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
                  <span
                    className="text-white/90 text-[14px] font-gilroy leading-[18px]"
                  >
                    {compareRank.name}
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {bonusTypes.map((bonus, rowIndex) => (
              <tr
                key={bonus.id}
                className="bg-white/10 backdrop-blur-[10px] border-b border-black/10 last:border-b-0"
              >
                <td
                  className="px-3 py-3"
                  style={{
                    borderRadius: rowIndex === bonusTypes.length - 1 ? '0 0 0 12px' : '0',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 flex items-center justify-center">
                      {bonus.imageSrc && (
                        <Image
                          src={bonus.imageSrc}
                          alt={bonus.label}
                          width={28}
                          height={28}
                          className="object-cover w-[28px] h-[28px]"
                        />
                      )}
                    </div>
                    <span
                      className="text-white text-[14px] font-gilroy leading-[18px]"
                    >
                      {bonus.label}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 text-center bg-white/20 backdrop-blur-[10px]">
                  {availabilityMatrix[bonus.id][activeRank.id] ? (
                    <span className="text-2xl" style={{ color: activeRank.color }}>
                      ★
                    </span>
                  ) : (
                    <span className="text-white/80 text-sm font-gilroy" >
                      ---
                    </span>
                  )}
                </td>
                <td
                  className="px-3 py-3 text-center"
                  style={{
                    borderRadius: rowIndex === bonusTypes.length - 1 ? '0 0 12px 0' : '0',
                  }}
                >
                  {availabilityMatrix[bonus.id][compareRank.id] ? (
                    <span className="text-2xl" style={{ color: compareRank.color }}>
                      ★
                    </span>
                  ) : (
                    <span className="text-white/60 text-sm font-gilroy" >
                      ---
                    </span>
                  )}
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
