"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { getMethodsForTab } from "../../mocks/payment-methods";
import { PaymentMethodId } from "../../types/payment-method-id";
import MethodList from "../common/MethodList";
import DepositCrypto from "./DepositCrypto";
import DepositCard from "./DepositCard";
import DepositEWallet from "./DepositEWallet";
import DepositHutch from "./DepositHutch";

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

  switch (selectedMethodId) {
    case PaymentMethodId.Visa:
    case PaymentMethodId.Mastercard:
    case PaymentMethodId.Amex:
      return <DepositCard />;
    case PaymentMethodId.Crypto:
      return <DepositCrypto />;
    case PaymentMethodId.ApplePay:
    case PaymentMethodId.GooglePay:
    case PaymentMethodId.EloPay:
      return <DepositEWallet />;
    case PaymentMethodId.OpenBanking:
      return <DepositHutch />;
    default:
      return null;
  }
};

export default DepositTab;
