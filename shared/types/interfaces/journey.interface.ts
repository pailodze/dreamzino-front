export interface IJourney {
  journeyId: number;
  journeyName: string;
  journeySlug: string;
  level: number;
  visualConfig: {
    backgroundGradient?: string[];
    pageBackground?: string;
    particleType?: string;
    overlayColor?: string;
    completionTitle?: string;
    completionCTA?: string;
    completionIsland?: {
      name?: string;
      icon?: string;
      accentColor?: string;
      reward?: string;
      task?: string;
      islandImageKey?: string;
      countdownDate?: string; // ISO 8601, e.g. "2026-03-09T08:00:00Z"
    };
  } | null;
  completionRule: {
    mandatoryStepTypes?: string[];
    optionalGroups?: { stepTypes: string[]; minRequired: number }[];
  } | null;
  completionBonusRewardName: string | null;
  journeyStatus: "IN_PROGRESS" | "COMPLETED" | "NOT_STARTED";
  steps: IJourneyStep[];
}

export interface IJourneyStep {
  stepId: number;
  stepType: string;
  position: number;
  mandatory: boolean;
  rewardName: string;
  rewardNameUnauthorized: string | null;
  grantMode: string;
  displayName: string | null;
  iconKey: string | null;
  accentColor: string | null;
  taskLabel: string | null;
  actionType: string | null;
  islandImageKey: string | null;
  wheelPrizes: IWheelPrize[] | null;
  status: "CLAIMABLE" | "GRANTED" | "SKIPPED" | null;
  stepCompleted: boolean;
  skippable: boolean;
  grantedData: {
    freespinCount?: number;
    freespinGameSlug?: string;
    freespinsUsed?: boolean;
    spinnerTicketCount?: number;
  } | null;
}

export interface IWheelPrize {
  label: string;
  color: string;
  bg1: string;
  bg2: string;
  jackpot?: boolean;
}
