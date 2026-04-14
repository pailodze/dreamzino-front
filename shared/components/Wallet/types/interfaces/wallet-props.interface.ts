import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { WalletTabEnum } from "@/shared/components/Wallet/types/enums/wallet-tab.enum";

export interface IWalletProps extends IDialogProps {
  activeTab?: WalletTabEnum;
}
