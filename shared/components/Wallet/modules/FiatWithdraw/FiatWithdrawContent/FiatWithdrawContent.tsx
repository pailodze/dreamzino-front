"use client";

import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import {
  useFiatWithdraw,
  AMOUNT_PRESETS,
} from "@/shared/components/Wallet/modules/FiatWithdraw/hooks/use-fiat-withdraw.hook";
import WarningIcon from "@/shared/components/Icons/WarningIcon";
import { ISavedCard } from "@/shared/types/interfaces/fiat-deposit.interface";

function getCardBrandLabel(brand: string): string {
  switch (brand?.toUpperCase()) {
    case "VISA":
      return "Visa";
    case "MASTER":
    case "MASTERCARD":
      return "Mastercard";
    case "AMEX":
      return "Amex";
    default:
      return brand || "Card";
  }
}

function getStatusColor(status: string): string {
  switch (status?.toUpperCase()) {
    case "PENDING":
      return "text-yellow-400";
    case "PROCESSING":
      return "text-blue-400";
    case "SUCCESS":
      return "text-green-400";
    case "FAILED":
      return "text-red-400";
    case "DECLINED":
      return "text-red-400";
    default:
      return "text-text-secondary";
  }
}

const SavedCardItem = ({
  card,
  isSelected,
  onSelect,
}: {
  card: ISavedCard;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    type="button"
    onClick={onSelect}
    className={`flex items-center justify-between w-full p-3 rounded-[8px] border transition-colors ${
      isSelected
        ? "border-primary bg-primary/10"
        : "border-[#FFFFFF14] bg-elevation-dark hover:border-[#FFFFFF29]"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-7 rounded bg-white/10">
        <span className="font-gilroy font-semibold text-[10px] text-white uppercase">
          {getCardBrandLabel(card.cardBrand)}
        </span>
      </div>
      <div className="flex flex-col items-start">
        <span className="font-gilroy font-semibold text-[13px] text-white">
          **** {card.cardLastFour}
        </span>
        <span className="font-gilroy text-[11px] text-text-secondary">
          {card.cardExpiryMonth}/{card.cardExpiryYear}
        </span>
      </div>
    </div>
  </button>
);

interface FiatWithdrawContentProps {
  currency?: string;
}

const FiatWithdrawContent = ({ currency = "USD" }: FiatWithdrawContentProps) => {
  const {
    isLoading,
    savedCards,
    selectedCardId,
    setSelectedCardId,
    amount,
    setAmount,
    withdrawals,
    isValid,
    handleSubmit,
    symbol,
    minAmount,
    maxAmount,
    supportsWithdrawal,
  } = useFiatWithdraw(currency);

  if (!supportsWithdrawal) {
    return (
      <div className="flex flex-col items-center gap-3 p-6">
        <span className="font-gilroy font-semibold text-[16px] text-white">
          Fiat Withdrawal Unavailable
        </span>
        <span className="font-gilroy text-[14px] text-text-secondary text-center">
          Fiat withdrawal is not available in your region at this time. Please
          use cryptocurrency for withdrawals.
        </span>
      </div>
    );
  }

  if (savedCards.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 p-6">
        <span className="font-gilroy font-semibold text-[16px] text-white">
          No Saved Cards
        </span>
        <span className="font-gilroy text-[14px] text-text-secondary text-center">
          You need to save a card during a deposit before you can withdraw to
          it. Make a deposit and check &quot;Save card for future deposits&quot;.
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Card Selection */}
      <div className="flex flex-col gap-2">
        <span className="font-gilroy font-semibold text-[14px] text-white">
          Withdraw To
        </span>
        <div className="flex flex-col gap-2">
          {savedCards.map((card) => (
            <SavedCardItem
              key={card.id}
              card={card}
              isSelected={selectedCardId === card.id}
              onSelect={() => setSelectedCardId(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Amount Section */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Amount ({currency})
          </span>
          <span className="font-gilroy text-[12px] text-text-secondary">
            Min: {symbol}{minAmount} &middot; Max: {symbol}{maxAmount.toLocaleString()}
          </span>
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-gilroy text-[14px] text-text-secondary">
            {symbol}
          </span>
          <input
            type="number"
            value={amount || ""}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Enter amount"
            className="w-full h-10 pl-7 pr-3 rounded-[8px] border border-[#FFFFFF14] bg-elevation-dark font-gilroy text-[14px] text-white placeholder:text-text-secondary focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {AMOUNT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className={`min-h-8 h-8 px-3 rounded-[6px] font-gilroy font-semibold text-[12px] leading-[16px] transition-colors ${
                amount === preset
                  ? "bg-primary text-black"
                  : "bg-elevation-dark text-text-secondary hover:bg-[#FFFFFF1A]"
              }`}
            >
              {symbol}{preset}
            </button>
          ))}
        </div>
      </div>

      {/* Info Notice */}
      <div className="flex items-center gap-2 py-2 px-3 rounded-[8px] bg-primary/10">
        <WarningIcon />
        <span className="font-gilroy font-semibold text-[12px] leading-[16px] text-primary">
          Funds will be credited to your card after admin approval
        </span>
      </div>

      {/* Submit Button */}
      <Button
        variant={ButtonVariantEnum.Primary}
        size={ButtonSizeEnum.Large}
        fullWidth
        onClick={handleSubmit}
        isLoading={isLoading}
        isDisabled={!isValid || isLoading}
      >
        {amount >= minAmount
          ? `Request Withdrawal ${symbol}${amount.toFixed(2)}`
          : "Request Withdrawal"}
      </Button>

      {/* Recent Withdrawals */}
      {withdrawals.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="h-[1px] w-full bg-[#FFFFFF14]" />
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Recent Withdrawals
          </span>
          <div className="flex flex-col gap-2">
            {withdrawals.slice(0, 5).map((w) => {
              const wSymbol = w.currency === "EUR" ? "\u20AC" : "$";
              return (
                <div
                  key={w.id}
                  className="flex items-center justify-between p-3 rounded-[8px] bg-elevation-dark"
                >
                  <div className="flex flex-col">
                    <span className="font-gilroy font-semibold text-[13px] text-white">
                      {wSymbol}{Number(w.amount).toFixed(2)}
                    </span>
                    <span className="font-gilroy text-[11px] text-text-secondary">
                      {getCardBrandLabel(w.cardBrand)} **** {w.cardLastFour}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span
                      className={`font-gilroy font-semibold text-[12px] ${getStatusColor(w.status)}`}
                    >
                      {w.status}
                    </span>
                    <span className="font-gilroy text-[11px] text-text-secondary">
                      {new Date(w.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default FiatWithdrawContent;
