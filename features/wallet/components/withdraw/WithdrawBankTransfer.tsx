"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import MethodFormShell from "../common/MethodFormShell";
import AmountInput from "../common/AmountInput";
import SubmitButton from "../common/SubmitButton";

const inputClass = "w-full px-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-white font-montserrat text-[14px] placeholder:text-secondary-divider focus:border-primary/60 outline-none";

const WithdrawBankTransfer: FC = () => {
  const { amountInput, setField, submit, isSubmitting } = useWalletStore();

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <AmountInput value={amountInput} onChange={(v) => setField("amountInput", v)} />
        <input type="text" placeholder="Account Holder Name" className={inputClass} />
        <input type="text" placeholder="IBAN / Account Number" className={inputClass} />
        <input type="text" placeholder="Sort Code / BIC" className={inputClass} />
      </MethodFormShell>
      <SubmitButton label="Withdraw" onClick={submit} isLoading={isSubmitting} isDisabled={!amountInput} />
    </div>
  );
};

export default WithdrawBankTransfer;
