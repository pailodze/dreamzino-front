import { FC } from "react";
import { IVipLevel } from "@/shared/types/interfaces/vip-level.interface";
import { getTranslations } from "next-intl/server"; // Will be used later
import BonusTableClient from "@/app/[locale]/(main)/oldvip/components/BonusTable/BonusTableClient";

const BONUS_TYPES = [
  {
    id: "birthday",
    emoji: "🎁",
    label: "Birthday Bonus",
    imageSrc: "/images/vip/table/depositbonus.png",
  },
  {
    id: "wheel",
    emoji: "🎰",
    label: "Crypto Wheel",
    imageSrc: "/images/vip/table/wheelspin.png",
  },
  {
    id: "rakeback",
    emoji: "💝",
    label: "Increased Rakeback",
    imageSrc: "/images/vip/table/increased.png",
  },
  {
    id: "cashback",
    emoji: "💰",
    label: "Monthly Cashback",
    imageSrc: "/images/vip/table/cashbackta.png",
  },
  {
    id: "reload",
    emoji: "💝",
    label: "Reload Bonus",
    imageSrc: "/images/vip/table/weekly rakeback.png",
  },
  {
    id: "levelup",
    emoji: "🏆",
    label: "Dedicated Vip Manager",
    imageSrc: "/images/vip/table/dedicated.png",
  },
  {
    id: "vipHost",
    emoji: "👔",
    label: "Random Bonuses",
    imageSrc: "/images/vip/table/randombonuses.png",
  },
  {
    id: "freeWithdrawal",
    emoji: "🚀",
    label: "Exclusive Promotion",
    imageSrc: "/images/vip/table/exclusivepromotion.png",
  },
];

const RANKS = [
  { id: "bronze", name: "Bronze", color: "#CD7F32", imageSrc: "/images/vip/bronze.png" },
  { id: "silver", name: "Silver", color: "#C0C0C0", imageSrc: "/images/vip/silver.png" },
  { id: "gold", name: "Gold", color: "#FFD700", imageSrc: "/images/vip/gold.png" },
  { id: "platinum", name: "Platinum", color: "#E91E63", imageSrc: "/images/vip/platinum.png" },
  { id: "diamond", name: "Diamond", color: "#2196F3", imageSrc: "/images/vip/diamond.png" },
];

const AVAILABILITY_MATRIX: Record<string, Record<string, boolean>> = {
  birthday: { bronze: true, silver: true, gold: true, platinum: true, diamond: true },
  wheel: { bronze: true, silver: true, gold: true, platinum: true, diamond: true },
  rakeback: { bronze: false, silver: true, gold: true, platinum: true, diamond: true },
  cashback: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  reload: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  levelup: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  vipHost: { bronze: false, silver: false, gold: false, platinum: true, diamond: true },
  freeWithdrawal: { bronze: false, silver: false, gold: false, platinum: false, diamond: true },
};

interface Props {
  userLevel: IVipLevel;
}

const BonusTable: FC<Props> = async (props) => {
  const t = await getTranslations(); // Will be used for bonus names later

  // Map rank name to rank index
  const rankMap: Record<string, number> = {
    "BRONZE": 0,
    "SILVER": 1,
    "GOLD": 2,
    "PLATINUM": 3,
    "DIAMOND": 4,
  };
  // Extract rank name from level name, handling variants like "Silver 2" or "VIP Diamond 3"
  const levelName = props?.userLevel?.level?.name || "";
  const levelTokens = levelName.toUpperCase().split(" ").filter(Boolean);
  const matchedRankKey = levelTokens.find((token) => token in rankMap) || "BRONZE";
  const activeRankIndex = rankMap[matchedRankKey] ?? 0;

  return (
    <div className="w-full">
      <h2
        className="text-white font-gilroy font-bold mb-4 text-[24px] leading-[36px] lg:text-[52px] lg:leading-[60px]"
      >
        Exclusive <span className="text-primary"> VIP Bonus</span>
      </h2>

      <BonusTableClient
        bonusTypes={BONUS_TYPES}
        ranks={RANKS}
        availabilityMatrix={AVAILABILITY_MATRIX}
        activeRankIndex={activeRankIndex}
      />
    </div>
  );
};

export default BonusTable;
