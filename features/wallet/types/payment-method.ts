import type { MethodType } from "./flow";
import type { PaymentMethodId } from "./payment-method-id";

export interface PaymentMethod {
  id: PaymentMethodId;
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
