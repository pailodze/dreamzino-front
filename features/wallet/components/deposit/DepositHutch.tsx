"use client";

import { FC, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import AmountInput from "../common/AmountInput";
import SubmitButton from "../common/SubmitButton";
import useWalletStore from "../../stores/wallet";
import { MOCK_PAYMENT_METHODS } from "../../mocks/payment-methods";
import { PaymentMethodId } from "../../types/payment-method-id";
import { fiatDepositService } from "../../services/fiat-deposit";

const QUICK_AMOUNTS = [150, 200, 250];

const DepositHutch: FC = () => {
  const { amountInput, setField, close: closeStore } = useWalletStore();
  const { close: closeDialog } = useDialog();
  const method = useMemo(
    () => MOCK_PAYMENT_METHODS.find((m) => m.id === PaymentMethodId.OpenBanking),
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!method) return null;

  const amountNum = Number(amountInput);
  const outOfRange =
    !amountInput ||
    Number.isNaN(amountNum) ||
    amountNum < method.minAmount ||
    amountNum > method.maxAmount;

  const onDeposit = async () => {
    setIsLoading(true);
    setError(null);
    const res = await fiatDepositService.getHutchPaymentUrl(amountNum, "EUR");
    setIsLoading(false);
    if (!res.ok || !res.data?.paymentUrl) {
      setError("Could not start payment. Please try again.");
      return;
    }
    const popup = window.open(
      res.data.paymentUrl,
      "_blank",
      "noopener,noreferrer",
    );
    if (!popup) {
      setError("Please allow pop-ups to continue to your bank.");
      return;
    }
    closeStore();
    closeDialog(DialogsEnum.WalletDialog, false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        className={twMerge(
          "flex flex-col gap-4 rounded-[16px] py-4",
          "bg-card border border-secondary-stroke [box-shadow:inset_0_0_17.1px_rgba(0,0,0,0.44)]",
          "md:bg-card-mid md:border-0 md:shadow-none",
        )}
      >
        <p className="px-4 font-montserrat font-semibold text-[12.8px] leading-[17.92px] text-secondary md:text-[14px] md:leading-[21px]">
          Min - Max ${method.minAmount} - ${method.maxAmount}
        </p>

        <div className="flex flex-col gap-4 px-4">
          <AmountInput
            value={amountInput}
            onChange={(v) => setField("amountInput", v)}
          />

          <div className="flex items-center gap-4">
            {QUICK_AMOUNTS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setField("amountInput", String(v))}
                className={twMerge(
                  "flex-1 min-w-0 rounded-[8px] p-2 text-center transition-colors",
                  "bg-card-mid font-montserrat font-semibold text-[14px] leading-[21px] text-white",
                  "md:bg-card-light md:font-alexandria md:font-medium md:text-[16px] md:leading-[24px]",
                )}
              >
                $ {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <p className="px-4 font-montserrat text-[12.8px] leading-[17.92px] text-error">
          {error}
        </p>
      )}

      <SubmitButton
        label="Deposit"
        onClick={onDeposit}
        isLoading={isLoading}
        isDisabled={outOfRange}
      />
    </div>
  );
};

export default DepositHutch;
