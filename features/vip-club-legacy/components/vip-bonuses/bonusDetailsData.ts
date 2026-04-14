
export interface BonusDetail {
  emoji: string;
  text: string;
}

export interface BonusSection {
  title: string;
  emoji: string;
  items: BonusDetail[];
}

export interface BonusDetailsData {
  sections: BonusSection[];
}

export const BONUS_DETAILS: Record<string, BonusDetailsData> = {
  "deposit-bonus": {
    sections: [
      {
        title: "Welcome Bonus Highlights",
        emoji: "🎉",
        items: [
          { emoji: "💰", text: "1st Deposit – Activate for 50% bonus, Wagering Requirement: 40x, up to 1,000 USDT." },
          { emoji: "💰", text: "2nd Deposit – Activate for 50% bonus, Wagering Requirement: 35x, up to 5,000 USDT." },
          { emoji: "💰", text: "3rd Deposit – Activate for 50% bonus, Wagering Requirement: 25x, up to 10,000 USDT." },
          { emoji: "🎯", text: "Max Bet: $15." },
        ],
      },
      {
        title: "Wagering Requirement",
        emoji: "",
        items: [
          { emoji: "•", text: "Once the wagering requirement is completed, the maximum amount you can retain is limited to the total of your deposit plus the bonus." },
          { emoji: "🌐", text: "Claim your Welcome Bonus using any supported cryptocurrency." },
          { emoji: "⚠️", text: "Important: Make sure to activate each bonus before making your 1st, 2nd, and 3rd deposits to enjoy these offers at MYBC.GAME." },
        ],
      },
    ],
  },
  "wheel-spin": {
    sections: [
      {
        title: "Spin the Wheel for a chance to win",
        emoji: "",
        items: [
          { emoji: "•", text: "Free Spins" },
          { emoji: "•", text: "Bonuses" },
          { emoji: "•", text: "Cash Rewards" },
          { emoji: "•", text: "Rakeback Boosts" },
          { emoji: "•", text: "Wheel Spin Tickets" },
          { emoji: "•", text: "and More!" },
          { emoji: "", text: "Each spin gives you a guaranteed prize." },
          { emoji: "", text: "Earn spins through gameplay, missions, or special promotions and claim your rewards instantly." },
        ],
      },
    ],
  },
  "weekly-rakeback": {
    sections: [
      {
        title: "Terms & Conditions",
        emoji: "",
        items: [
          { emoji: "•", text: "Eligibility: Increased Rakeback is available only to verified users who meet the promotion’s level or VIP requirements." },
          { emoji: "•", text: "Rakeback Calculation: Rakeback is calculated based on the total wagered amount and the user’s active Rakeback percentage. Only valid bets qualify" },
          { emoji: "•", text: "Increased Rate: The increased percentage applies only during the promotion period or as granted by a VIP level, mission, or special reward" },
          { emoji: "•", text: "Promo Duration: Increased Rakeback is valid only for the specified period. After expiration, the standard Rakeback rate automatically applies" },
          { emoji: "•", text: "Rewards Distribution: Rakeback rewards are credited to the user’s balance as bonus funds or real funds, depending on the promotion details" },
          { emoji: "•", text: "Wagering Requirements: If credited as bonus funds, standard wagering requirements apply before withdrawal" },
          { emoji: "•", text: "Excluded Bets: Void, canceled, or irregular bets do not count toward Rakeback." },
          { emoji: "", text: "Any attempts to exploit low-risk or fraudulent betting patterns may void Rakeback earnings." },
          { emoji: "•", text: "Changes & Removal: The casino reserves the right to modify, suspend, or remove the Increased Rakeback offer at any time." },
        ],
      },
    ],
  },
  "cashback": {
    sections: [
      {
        title: "Terms & Conditions",
        emoji: "",
        items: [
          { emoji: "•", text: "Eligibility: Cashback is available only to registered players with verified accounts" },
          { emoji: "•", text: "Calculation: Cashback is calculated on net losses during the promo period (bets minus winnings, excluding bonuses)" },
          { emoji: "•", text: "Rate: The cashback percentage depends on your level or the active promotion" },
          { emoji: "•", text: "Payout: Cashback is credited as bonus funds unless stated otherwise" },
          { emoji: "•", text: "Wagering: Standard wagering requirements apply to cashback bonuses" },
          { emoji: "•", text: "Period: Cashback applies only to losses during the specified timeframe (daily, weekly, or monthly)" },
          { emoji: "•", text: "Exclusions: Void, canceled, or irregular bets do not count toward cashback" },
          { emoji: "•", text: "Abuse: The casino may deny cashback if misuse or bonus abuse is detected" },
        ],
      },
    ],
  },
  "increased-rakeback": {
    sections: [
      {
        title: "Terms & Conditions",
        emoji: "",
        items: [
          { emoji: "•", text: "Eligibility: Increased Rakeback is available only to verified users who meet the promotion’s level or VIP requirements." },
          { emoji: "•", text: "Rakeback Calculation: Rakeback is calculated based on the total wagered amount and the user’s active Rakeback percentage. Only valid bets qualify." },
          { emoji: "•", text: "Increased Rate: The increased percentage applies only during the promotion period or as granted by a VIP level, mission, or special reward" },
          { emoji: "•", text: "Promo Duration: Increased Rakeback is valid only for the specified period. After expiration, the standard Rakeback rate automatically applies" },
          { emoji: "•", text: "Rewards Distribution: Rakeback rewards are credited to the user’s balance as bonus funds or real funds, depending on the promotion details" },
          { emoji: "•", text: "Wagering Requirements: If credited as bonus funds, standard wagering requirements apply before withdrawal" },
          { emoji: "•", text: "Excluded Bets: Void, canceled, or irregular bets do not count toward Rakeback." },
          { emoji: "•", text: "Any attempts to exploit low-risk or fraudulent betting patterns may void Rakeback earnings." },
        ],
      },
    ],
  },
  "vip-manager": {
    sections: [
      {
        title: "Welcome Bonus Highlights",
        emoji: "",
        items: [
          { emoji: "•", text: "Enjoy priority service with your own Dedicated VIP Manager." },
          { emoji: "•", text: "You’ll get:" },
          { emoji: "•", text: "Personalized Support" },
          { emoji: "•", text: "Faster Assistance" },
          { emoji: "•", text: "Exclusive Offers" },
          { emoji: "•", text: "and help with anything from bonuses to withdrawals." },
          { emoji: "•", text: "Your manager ensures a smooth, premium experience tailored to your play style." },
        ],
      },
    ],
  },
  "random-bonuses": {
    sections: [
      {
        title: "Terms & Conditions",
        emoji: "",
        items: [
          { emoji: "🎲", text: "Random bonus drops for active VIP players" },
          { emoji: "🎊", text: "Special occasion bonuses (birthdays, holidays)" },
          { emoji: "💫", text: "Unexpected free spins and bonus cash" },
        ],
      },
    ],
  },
  "exclusive-promotions": {
    sections: [
      {
        title: "How it works?",
        emoji: "",
        items: [
          { emoji: "•", text: "These promotion is crafted to give loyal players extra value, bigger payouts, and unforgettable gaming moments." },
        ],
      },
    ],
  },
};
