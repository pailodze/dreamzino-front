"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { getMethodsForTab } from "../../mocks/payment-methods";
import { MOCK_PAYMENT_METHODS } from "../../mocks/payment-methods";
import MethodList from "../common/MethodList";
import DepositCrypto from "./DepositCrypto";
import DepositCard from "./DepositCard";
import DepositEWallet from "./DepositEWallet";
import DepositBankTransfer from "./DepositBankTransfer";

const DepositTab: FC = () => {
  const { step, selectedMethodId, realBalanceUsd, selectMethod } = useWalletStore();

  if (step === "method-list") {
    return (
      <MethodList
        methods={getMethodsForTab("deposit")}
        balanceUsd={realBalanceUsd}
        title="Choose Payment Method"
        onSelectMethod={selectMethod}
      />
    );
  }

  const method = MOCK_PAYMENT_METHODS.find((m) => m.id === selectedMethodId);
  if (!method) return null;

  switch (method.type) {
    case "crypto":
      return <DepositCrypto />;
    case "card":
      return <DepositCard />;
    case "ewallet":
      return <DepositEWallet />;
    case "bank":
      return <DepositBankTransfer />;
    default:
      return null;
  }
};

export default DepositTab;
