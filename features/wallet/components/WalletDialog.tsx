"use client";

import { FC } from "react";
import Dialog from "@/features/dialogs/components/Dialog";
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

const WalletDialog: FC<Props> = (props) => {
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
    <Dialog
      id={props.id}
      isOpen={props.isOpen}
      className="max-w-[584px]"
      placement="center"
      classNames={{ base: "bg-[transparent] shadow-none", body: "p-8" }}
      shouldRenderHeader={false}
    >
      {step === "unverified" ? (
        <UnverifiedScreen onClose={handleClose} onVerify={onVerify} />
      ) : (
        <div className="flex flex-col gap-4 p-8 h-full overflow-hidden bg-card rounded-[16px]">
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
    </Dialog>
  );
};

export default WalletDialog;
