
export interface BonusDetail {
  emoji: string;
  textKey: string;
}

export interface BonusSection {
  titleKey: string;
  emoji: string;
  items: BonusDetail[];
}

export interface BonusDetailsData {
  sections: BonusSection[];
}

export const BONUS_DETAILS: Record<string, BonusDetailsData> = {
  "deposit-bonus": {
    sections: [],
  },
  "wheel-spin": {
    sections: [
      {
        titleKey: "spinTheWheelTitle",
        emoji: "",
        items: [
          { emoji: "•", textKey: "freeSpins" },
          { emoji: "•", textKey: "bonuses" },
          { emoji: "•", textKey: "cashRewards" },
          { emoji: "•", textKey: "rakebackBoosts" },
          { emoji: "•", textKey: "wheelSpinTickets" },
          { emoji: "•", textKey: "andMore" },
          { emoji: "", textKey: "guaranteedPrize" },
          { emoji: "", textKey: "earnSpinsDesc" },
        ],
      },
    ],
  },
  "weekly-rakeback": {
    sections: [
      {
        titleKey: "termsAndConditions",
        emoji: "",
        items: [
          { emoji: "•", textKey: "eligibilityRakeback" },
          { emoji: "•", textKey: "rakebackCalculation" },
          { emoji: "•", textKey: "increasedRate" },
          { emoji: "•", textKey: "promoDuration" },
          { emoji: "•", textKey: "rewardsDistribution" },
          { emoji: "•", textKey: "wageringRequirements" },
          { emoji: "•", textKey: "excludedBets" },
          { emoji: "", textKey: "exploitWarning" },
          { emoji: "•", textKey: "changesRemoval" },
        ],
      },
    ],
  },
  "cashback": {
    sections: [
      {
        titleKey: "termsAndConditions",
        emoji: "",
        items: [
          { emoji: "•", textKey: "eligibilityCashback" },
          { emoji: "•", textKey: "calculationCashback" },
          { emoji: "•", textKey: "rateCashback" },
          { emoji: "•", textKey: "payoutCashback" },
          { emoji: "•", textKey: "wageringCashback" },
          { emoji: "•", textKey: "periodCashback" },
          { emoji: "•", textKey: "exclusionsCashback" },
          { emoji: "•", textKey: "abuseCashback" },
        ],
      },
    ],
  },
  "increased-rakeback": {
    sections: [
      {
        titleKey: "termsAndConditions",
        emoji: "",
        items: [
          { emoji: "•", textKey: "eligibilityRakeback" },
          { emoji: "•", textKey: "rakebackCalculation" },
          { emoji: "•", textKey: "increasedRate" },
          { emoji: "•", textKey: "promoDuration" },
          { emoji: "•", textKey: "rewardsDistribution" },
          { emoji: "•", textKey: "wageringRequirements" },
          { emoji: "•", textKey: "excludedBets" },
          { emoji: "", textKey: "exploitWarning" },
        ],
      },
    ],
  },
  "vip-manager": {
    sections: [
      {
        titleKey: "welcomeBonusHighlights",
        emoji: "",
        items: [
          { emoji: "•", textKey: "vipManagerDesc" },
          { emoji: "•", textKey: "youllGet" },
          { emoji: "•", textKey: "personalizedSupport" },
          { emoji: "•", textKey: "fasterAssistance" },
          { emoji: "•", textKey: "exclusiveOffers" },
          { emoji: "•", textKey: "helpWithAnything" },
          { emoji: "•", textKey: "managerEnsures" },
        ],
      },
    ],
  },
  "random-bonuses": {
    sections: [
      {
        titleKey: "termsAndConditions",
        emoji: "",
        items: [
          { emoji: "🎲", textKey: "randomBonusDrops" },
          { emoji: "🎊", textKey: "specialOccasion" },
          { emoji: "💫", textKey: "unexpectedBonus" },
        ],
      },
    ],
  },
  "exclusive-promotions": {
    sections: [
      {
        titleKey: "howItWorksQuestion",
        emoji: "",
        items: [
          { emoji: "•", textKey: "exclusivePromotionsDesc" },
        ],
      },
    ],
  },
};
