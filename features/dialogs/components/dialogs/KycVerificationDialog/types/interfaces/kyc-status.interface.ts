export interface IKycStatus {
  verified: boolean;
  canSubmit: boolean;
  status: string;
  rejectionReason: string;
  kycMode?: string;
  provider?: string;
  sonioSessionId?: string;
  sonioStartUrl?: string;
}
