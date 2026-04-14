import { IDialogProps } from "@/types/dialog-props";
import { WalletTabEnum } from "@/features/wallet/components/wallet/types/enums/wallet-tab.enum";

export interface IWalletProps extends IDialogProps {
  activeTab?: WalletTabEnum;
}
