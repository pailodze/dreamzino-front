import { IDialogProps } from "@/types/dialog-props";
import { WalletTabEnum } from "@/features/wallet/types/enums/wallet-tab";

export interface IWalletProps extends IDialogProps {
  activeTab?: WalletTabEnum;
}
