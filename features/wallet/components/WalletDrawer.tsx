"use client";

import { FC } from "react";
import Drawer from "@/features/dialogs/components/drawers/Drawer";
import { IDialogProps } from "@/types/dialog-props";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useWalletShell } from "../hooks/use-wallet-shell";
import CashierHeader from "./common/CashierHeader";
import WalletTabBar from "./common/WalletTabBar";
import WalletStepContent from "./common/WalletStepContent";
import UnverifiedScreen from "./common/UnverifiedScreen";
import type { WalletTab } from "../types/flow";
import type { PaymentMethodId } from "../types/payment-method-id";

interface Props extends IDialogProps {
  initialTab?: WalletTab;
  initialMethodId?: PaymentMethodId;
}

const WalletDrawer: FC<Props> = (props) => {
  const {
    activeTab,
    step,
    lastTxnRef,
    lastError,
    title,
    showTabs,
    setTab,
    retry,
    handleClose,
    handleBack,
  } = useWalletShell({
    id: props.id,
    initialTab: props.initialTab,
    initialMethodId: props.initialMethodId,
  });

  const { open } = useDialog();

  const onVerify = () => {
    handleClose();
    open(DialogsEnum.KycVerificationDialog, {});
  };

  return (
    <Drawer
      id={props.id}
      isOpen={props.isOpen}
      placement="bottom"
      classNames={{
        base: "h-auto max-h-[90vh] bg-[transparent] shadow-none",
        content: "bg-[transparent] shadow-none rounded-none",
        body: "p-0",
      }}
    >
      {step === "unverified" ? (
        <div className="p-4">
          <UnverifiedScreen onClose={handleClose} onVerify={onVerify} />
        </div>
      ) : (
        <div className="flex flex-col gap-4 py-4 px-4 h-full overflow-hidden bg-[rgba(12,13,18,1)] rounded-t-[32px]">
          <CashierHeader title={title} onBack={handleBack} onClose={handleClose} />
          {showTabs && <WalletTabBar activeTab={activeTab} onTabChange={setTab} />}
          <div className="flex-1 overflow-y-auto min-h-0">
            <WalletStepContent
              step={step}
              activeTab={activeTab}
              lastTxnRef={lastTxnRef}
              lastError={lastError}
              onRetry={retry}
              onClose={handleClose}
              onVerify={onVerify}
            />
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default WalletDrawer;
