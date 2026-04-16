"use client";

import { FC, useCallback } from "react";
import useWalletStore from "../../stores/wallet";
import { MOCK_PAYMENT_METHODS } from "../../mocks/payment-methods";
import EWalletRedirect from "../common/EWalletRedirect";

const DepositEWallet: FC = () => {
  const { selectedMethodId, submit } = useWalletStore();
  const method = MOCK_PAYMENT_METHODS.find((m) => m.id === selectedMethodId);

  const onComplete = useCallback(() => {
    submit();
  }, [submit]);

  return <EWalletRedirect providerName={method?.label ?? "provider"} onComplete={onComplete} />;
};

export default DepositEWallet;
