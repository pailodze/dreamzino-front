"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import MethodFormShell from "../common/MethodFormShell";
import AmountInput from "../common/AmountInput";
import CardForm from "../common/CardForm";
import SubmitButton from "../common/SubmitButton";

const DepositCard: FC = () => {
  const { amountInput, cardDraft, setField, setCardField, submit, isSubmitting } = useWalletStore();

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <AmountInput value={amountInput} onChange={(v) => setField("amountInput", v)} />
        <CardForm draft={cardDraft} onChange={setCardField} />
      </MethodFormShell>
      <SubmitButton
        label="Deposit"
        onClick={submit}
        isLoading={isSubmitting}
        isDisabled={!amountInput || !cardDraft.number}
      />
    </div>
  );
};

export default DepositCard;
