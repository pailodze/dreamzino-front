export type VerificationEventType =
  | "REGISTRATION"
  | "KYC_APPROVED"
  | "PHONE_VERIFIED"
  | "TELEGRAM_LINKED"
  | "FIRST_DEPOSIT";

export interface IVerificationRewardStep {
  ruleId: number;
  eventType: VerificationEventType;
  position: number;
  rewardName: string;
  prerequisiteEvents: VerificationEventType[];
  eventCompleted: boolean;
  status: "PENDING" | "CLAIMABLE" | "GRANTED" | null;
  grantedData: { freespinCount?: number; freespinGameSlug?: string; freespinsUsed?: boolean; spinnerTicketCount?: number } | null;
  // Presentation fields from verification_event_config
  displayName: string | null;
  iconKey: string | null;
  accentColor: string | null;
  taskLabel: string | null;
  actionType: string | null;
  islandImageKey: string | null;
  rewardNameUnauthorized: string | null;
}
