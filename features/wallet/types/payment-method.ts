import type { MethodType } from "./flow";

export interface PaymentMethod {
  id: string;
  type: MethodType;
  label: string;
  iconUrl: string;
  brandColor: string;
  minAmount: number;
  maxAmount: number;
  feePct: number;
  depositEnabled: boolean;
  withdrawEnabled: boolean;
}
