export interface BonusType {
  id: string;
  emoji: string;
  label: string;
  labelKey: string;
  imageSrc: string;
}

export interface Rank {
  id: string;
  name: string;
  level: string;
  levelKey: string;
  color: string;
  imageSrc: string;
  orbImage: string;
}

export const BONUS_TYPES: BonusType[] = [
  {
    id: "deposit",
    emoji: "🎁",
    label: "Deposit Bonus",
    labelKey: "depositBonus",
    imageSrc: "/images/vip/table/depositbonus.png",
  },
  {
    id: "wheel",
    emoji: "🎰",
    label: "Wheel Spin",
    labelKey: "wheelSpin",
    imageSrc: "/images/vip/table/wheelspin.png",
  },
  {
    id: "vipHost",
    emoji: "👔",
    label: "Random Bonuses",
    labelKey: "randomBonuses",
    imageSrc: "/images/vip/table/randombonuses.png",
  },
  {
    id: "cashback",
    emoji: "💰",
    label: "Cash Back",
    labelKey: "cashback",
    imageSrc: "/images/vip/table/cashbackta.png",
  },
  {
    id: "levelup",
    emoji: "🏆",
    label: "Dedicated Vip Manager",
    labelKey: "dedicatedVipManager",
    imageSrc: "/images/vip/table/dedicated.png",
  },
  {
    id: "reload",
    emoji: "💝",
    label: "Weekly Rakeback",
    labelKey: "weeklyRakeback",
    imageSrc: "/images/vip/table/weekly rakeback.png",
  },
  {
    id: "rakeback",
    emoji: "💝",
    label: "Increased Rakeback",
    labelKey: "increasedRakeback",
    imageSrc: "/images/vip/table/increased.png",
  },
  {
    id: "freeWithdrawal",
    emoji: "🚀",
    label: "Exclusive Promotion",
    labelKey: "exclusivePromotion",
    imageSrc: "/images/vip/table/exclusivepromotion.png",
  },
];

export const RANKS: Rank[] = [
  { id: "bronze", name: "Novice", level: "Level 1", levelKey: "level1", color: "#CD7F32", imageSrc: "/images/vip/table/novice-character.png", orbImage: "/images/vip/table/orb-bronze.png" },
  { id: "silver", name: "Legend", level: "Level 2", levelKey: "level2", color: "#C0C0C0", imageSrc: "/images/vip/table/legend-character.png", orbImage: "/images/vip/table/orb-amethyst.png" },
  { id: "gold", name: "Grand", level: "Level 3", levelKey: "level3", color: "#FFD700", imageSrc: "/images/vip/table/grand-character.png", orbImage: "/images/vip/table/orb-orange.png" },
  { id: "platinum", name: "Supreme", level: "Level 4", levelKey: "level4", color: "#E91E63", imageSrc: "/images/vip/table/mythic-character.png", orbImage: "/images/vip/table/orb-purple.png" },
  { id: "diamond", name: "Elite", level: "Top Level", levelKey: "topLevelLabel", color: "#2196F3", imageSrc: "/images/vip/table/celestial-character.png", orbImage: "/images/vip/table/orb-celestial.png" },
];

// Map of level names to their rank IDs
export const LEVEL_TO_RANK: Record<string, string> = {
  "Novice": "bronze",
  "Legend": "silver",
  "Grand": "gold",
  "Supreme": "platinum",
  "Elite": "diamond",
};

// Bonus availability matrix: which bonuses are available at which rank
export const BONUS_AVAILABILITY: Record<string, Record<string, boolean>> = {
  deposit: { bronze: true, silver: true, gold: true, platinum: true, diamond: true },
  wheel: { bronze: true, silver: true, gold: true, platinum: true, diamond: true },
  vipHost: { bronze: false, silver: true, gold: true, platinum: true, diamond: true },
  cashback: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  levelup: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  reload: { bronze: false, silver: false, gold: true, platinum: true, diamond: true },
  rakeback: { bronze: false, silver: false, gold: false, platinum: true, diamond: true },
  freeWithdrawal: { bronze: false, silver: false, gold: false, platinum: false, diamond: true },
};

/**
 * Get active bonuses for a given level name
 * @param levelName - The user's current VIP level name (e.g., "Novice", "Legend", "Grand", etc.)
 * @returns Array of active bonuses for that level
 */
export function getActiveBonusesForLevel(levelName: string): BonusType[] {
  const rankId = LEVEL_TO_RANK[levelName];

  if (!rankId) {
    return [];
  }

  return BONUS_TYPES.filter(bonus => {
    return BONUS_AVAILABILITY[bonus.id]?.[rankId] === true;
  });
}
