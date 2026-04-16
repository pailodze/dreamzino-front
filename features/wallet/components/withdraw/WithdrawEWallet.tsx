"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import MethodFormShell from "../common/MethodFormShell";
import AmountInput from "../common/AmountInput";
import SubmitButton from "../common/SubmitButton";

const WithdrawEWallet: FC = () => {
  const { amountInput, setField, submit, isSubmitting } = useWalletStore();

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <AmountInput value={amountInput} onChange={(v) => setField("amountInput", v)} />
      </MethodFormShell>
      <SubmitButton label="Withdraw" onClick={submit} isLoading={isSubmitting} isDisabled={!amountInput} />
    </div>
  );
};

export default WithdrawEWallet;
