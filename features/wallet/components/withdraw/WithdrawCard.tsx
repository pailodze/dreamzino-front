"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import MethodFormShell from "../common/MethodFormShell";
import AmountInput from "../common/AmountInput";
import SubmitButton from "../common/SubmitButton";
import { MOCK_SAVED_CARDS } from "../../mocks/saved-cards";

const WithdrawCard: FC = () => {
  const { amountInput, selectedSavedCardId, setField, selectSavedCard, submit, isSubmitting } = useWalletStore();

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <div className="flex flex-col gap-2">
          <span className="font-montserrat font-semibold text-[12.8px] text-secondary">Select Card</span>
          {MOCK_SAVED_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => selectSavedCard(card.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg border transition-colors ${
                selectedSavedCardId === card.id
                  ? "bg-primary/10 border-primary"
                  : "bg-card-light border-secondary-stroke"
              }`}
            >
              <span className="font-montserrat font-semibold text-[14px] text-white">
                {card.brand} •••• {card.lastFour}
              </span>
              <span className="font-montserrat text-[12.8px] text-secondary-icon ml-auto">
                {card.expiryMonth}/{card.expiryYear}
              </span>
            </button>
          ))}
        </div>
        <AmountInput value={amountInput} onChange={(v) => setField("amountInput", v)} />
      </MethodFormShell>
      <SubmitButton
        label="Withdraw"
        onClick={submit}
        isLoading={isSubmitting}
        isDisabled={!amountInput || !selectedSavedCardId}
      />
    </div>
  );
};

export default WithdrawCard;
