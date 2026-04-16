"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { getMethodsForTab, MOCK_PAYMENT_METHODS } from "../../mocks/payment-methods";
import MethodList from "../common/MethodList";
import WithdrawCrypto from "./WithdrawCrypto";
import WithdrawCard from "./WithdrawCard";
import WithdrawEWallet from "./WithdrawEWallet";
import WithdrawBankTransfer from "./WithdrawBankTransfer";
import WithdrawPreview from "./WithdrawPreview";

const WithdrawTab: FC = () => {
  const { step, selectedMethodId, realBalanceUsd, selectMethod } = useWalletStore();

  if (step === "method-list") {
    return (
      <MethodList
        methods={getMethodsForTab("withdraw")}
        balanceUsd={realBalanceUsd}
        title="Choose Withdrawal Method"
        onSelectMethod={selectMethod}
      />
    );
  }

  if (step === "preview") {
    return <WithdrawPreview />;
  }

  const method = MOCK_PAYMENT_METHODS.find((m) => m.id === selectedMethodId);
  if (!method) return null;

  switch (method.type) {
    case "crypto":
      return <WithdrawCrypto />;
    case "card":
      return <WithdrawCard />;
    case "ewallet":
      return <WithdrawEWallet />;
    case "bank":
      return <WithdrawBankTransfer />;
    default:
      return null;
  }
};

export default WithdrawTab;
