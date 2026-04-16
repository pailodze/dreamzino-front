"use client";

import { FC } from "react";
import DepositTab from "../deposit/DepositTab";
import WithdrawTab from "../withdraw/WithdrawTab";
import SuccessScreen from "./SuccessScreen";
import ErrorScreen from "./ErrorScreen";
import PendingScreen from "./PendingScreen";
import UnverifiedScreen from "./UnverifiedScreen";
import type { FlowStep, WalletTab } from "../../types/flow";

interface Props {
  step: FlowStep;
  activeTab: WalletTab;
  lastTxnRef: string | null;
  lastError: string | null;
  onRetry: () => void;
  onClose: () => void;
  onVerify: () => void;
}

const WalletStepContent: FC<Props> = ({
  step,
  activeTab,
  lastTxnRef,
  lastError,
  onRetry,
  onClose,
  onVerify,
}) => {
  switch (step) {
    case "success":
      return <SuccessScreen txnRef={lastTxnRef} onClose={onClose} />;
    case "error":
      return <ErrorScreen message={lastError ?? undefined} onRetry={onRetry} onClose={onClose} />;
    case "pending":
      return <PendingScreen onClose={onClose} />;
    case "unverified":
      return <UnverifiedScreen onClose={onClose} onVerify={onVerify} />;
    default:
      return activeTab === "deposit" ? <DepositTab /> : <WithdrawTab />;
  }
};

export default WalletStepContent;
