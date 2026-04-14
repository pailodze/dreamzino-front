"use client";

import { useState } from "react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { useFiatDeposit } from "@/shared/components/Wallet/modules/FiatDeposit/hooks/use-fiat-deposit.hook";
import WarningIcon from "@/shared/components/Icons/WarningIcon";
import { ISavedCard } from "@/shared/types/interfaces/fiat-deposit.interface";

const AMOUNT_PRESETS = [10, 25, 50, 100, 250, 500];

const MAX_SAVED_CARDS = 5;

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

const SavedCardItem = ({
  card,
  isSelected,
  onSelect,
  onDelete,
}: {
  card: ISavedCard;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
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
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onDelete();
      }}
      className="p-1.5 rounded hover:bg-white/10 transition-colors"
    >
      <svg
        className="w-4 h-4 text-text-secondary hover:text-red-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </button>
  </button>
);

interface FiatDepositContentProps {
  currency?: string;
}

const FiatDepositContent = ({ currency = "USD" }: FiatDepositContentProps) => {
  const {
    control,
    amount,
    isValid,
    isLoading,
    isVerifying,
    is3dsProcessing,
    setAmount,
    savedCards,
    selectedCardId,
    saveCard,
    setSaveCard,
    handleSelectCard,
    handleDeleteCard,
    handleAddCard,
    onSubmit,
    currencyConfig,
    supportsCardSaving,
    supportsCardVerification,
    isPraxis,
    praxisGate,
    isMifinity,
    mifinityToken,
    isHutch,
    isKlyme,
    klymeUuid,
    klymeWidgetUrl,
    isRillpay,
  } = useFiatDeposit(currency);
  const [showBilling, setShowBilling] = useState(false);

  const symbol = currencyConfig.symbol;

  if (is3dsProcessing) {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="font-gilroy font-semibold text-[16px] text-white">
          {isHutch || isRillpay ? "Completing Bank Transfer" : "Completing Card Verification"}
        </span>
        <span className="font-gilroy text-[14px] text-text-secondary text-center">
          {isHutch || isRillpay
            ? "Please complete the bank transfer in the new tab. Your balance will update automatically once the payment is confirmed."
            : "Please complete the verification in the new tab. Your balance will update automatically once confirmed."}
        </span>
      </div>
    );
  }

  // Mifinity: show widget iframe after token is received
  if (mifinityToken) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="text-center">
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Complete your payment
          </span>
          <p className="font-gilroy text-[12px] text-text-secondary mt-1">
            Please complete the payment in the form below.
          </p>
        </div>
        <div
          id="mifinity-widget-container"
          className="w-full min-h-[400px] rounded-[8px] overflow-hidden"
          ref={(el) => {
            if (el && typeof window !== "undefined" && (window as any).MiFinityWidget) {
              (window as any).MiFinityWidget.init({
                container: el,
                token: mifinityToken,
              });
            }
          }}
        />
      </div>
    );
  }

  // Klyme: show widget after UUID is received
  if (klymeUuid) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="text-center">
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Complete your bank transfer
          </span>
          <p className="font-gilroy text-[12px] text-text-secondary mt-1">
            Select your bank and authorize the payment below.
          </p>
        </div>
        <div
          dangerouslySetInnerHTML={{
            __html: `<klyme-widget id="${klymeUuid}" lang="en" country="auto"></klyme-widget>`,
          }}
        />
      </div>
    );
  }

  const usingSavedCard = selectedCardId !== null;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Amount Section */}
      <div className="flex flex-col gap-2">
        <Input
          control={control}
          type="number"
          name="amount"
          size="md"
          label={`Amount (${currency})`}
          placeholder="Enter amount"
          startContent={
            <span className="font-gilroy text-[14px] text-text-secondary">
              {symbol}
            </span>
          }
          labelEndContent={
            <span className="font-gilroy text-[12px] text-text-secondary">
              Min: {symbol}{currencyConfig.minDeposit} &middot; Max: {symbol}{currencyConfig.maxDeposit.toLocaleString()}
            </span>
          }
        />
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

      {/* Card & Billing sections — hidden for Mifinity (widget), Hutch (redirect), Klyme (widget) */}
      {!isMifinity && !isHutch && !isKlyme && !isRillpay && <>
      {/* Saved Cards Section — only shown if provider supports card saving */}
      {supportsCardSaving && savedCards.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Saved Cards
          </span>
          <div className="flex flex-col gap-2">
            {savedCards.map((card) => (
              <SavedCardItem
                key={card.id}
                card={card}
                isSelected={selectedCardId === card.id}
                onSelect={() => handleSelectCard(card.id)}
                onDelete={() => handleDeleteCard(card.id)}
              />
            ))}
            <button
              type="button"
              onClick={() => handleSelectCard(null)}
              className={`flex items-center gap-2 w-full p-3 rounded-[8px] border transition-colors ${
                !usingSavedCard
                  ? "border-primary bg-primary/10"
                  : "border-[#FFFFFF14] bg-elevation-dark hover:border-[#FFFFFF29]"
              }`}
            >
              <svg
                className="w-5 h-5 text-text-secondary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="font-gilroy font-semibold text-[13px] text-white">
                Use a new card
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Card Details Section (hidden when using saved card) */}
      {!usingSavedCard && (
        <div className="flex flex-col gap-3 p-4 bg-elevation-dark rounded-[8px]">
          <span className="font-gilroy font-semibold text-[14px] text-white">
            Card Details
          </span>

          {isPraxis ? (
            <>
              {/* PraxisGate secure iframe fields */}
              {praxisGate.isLoading && (
                <div className="flex items-center justify-center py-4">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <span className="ml-2 font-gilroy text-[13px] text-text-secondary">Loading secure form...</span>
                </div>
              )}
              {praxisGate.error && (
                <div className="py-2 px-3 rounded-[6px] bg-red-500/10 border border-red-500/30">
                  <span className="font-gilroy text-[12px] text-red-400">{praxisGate.error}</span>
                </div>
              )}
              <div className={praxisGate.isLoading ? "opacity-0 h-0 overflow-hidden" : ""}>
                <div className="flex flex-col gap-3">
                  <div>
                    <span className="font-gilroy text-[12px] text-text-secondary mb-1 block">Card Number</span>
                    <div id="secure-card-number" className="h-[44px] px-3 rounded-[8px] border border-[#FFFFFF14] bg-[#FFFFFF08]" />
                  </div>
                  <div>
                    <span className="font-gilroy text-[12px] text-text-secondary mb-1 block">Cardholder Name</span>
                    <div id="secure-card-holder" className="h-[44px] px-3 rounded-[8px] border border-[#FFFFFF14] bg-[#FFFFFF08]" />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <span className="font-gilroy text-[12px] text-text-secondary mb-1 block">Expiry</span>
                      <div id="secure-exp" className="h-[44px] px-3 rounded-[8px] border border-[#FFFFFF14] bg-[#FFFFFF08]" />
                    </div>
                    <div className="flex-1">
                      <span className="font-gilroy text-[12px] text-text-secondary mb-1 block">CVV</span>
                      <div id="secure-cvv" className="h-[44px] px-3 rounded-[8px] border border-[#FFFFFF14] bg-[#FFFFFF08]" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Save card checkbox */}
              <label className="flex items-center gap-2 cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                  className="w-4 h-4 rounded border-[#FFFFFF29] bg-transparent accent-primary"
                />
                <span className="font-gilroy text-[13px] text-text-secondary">
                  Save card for future deposits
                </span>
              </label>
            </>
          ) : (
            <>
              {/* Standard card input fields for non-Praxis gateways */}
              <Input
                control={control}
                name="cardNumber"
                size="md"
                label="Card Number"
                placeholder="1234 5678 9012 3456"
              />
              <Input
                control={control}
                name="cardHolder"
                size="md"
                label="Cardholder Name"
                placeholder="John Doe"
              />
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    control={control}
                    name="cardExpiryMonth"
                    size="md"
                    label="Month"
                    placeholder="MM"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    control={control}
                    name="cardExpiryYear"
                    size="md"
                    label="Year"
                    placeholder="YYYY"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    control={control}
                    name="cardCvv"
                    size="md"
                    label="CVV"
                    placeholder="123"
                    type="password"
                  />
                </div>
              </div>
              {/* Save card checkbox — only if provider supports card saving */}
              {supportsCardSaving && savedCards.length < MAX_SAVED_CARDS && (
                <label className="flex items-center gap-2 cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    checked={saveCard}
                    onChange={(e) => setSaveCard(e.target.checked)}
                    className="w-4 h-4 rounded border-[#FFFFFF29] bg-transparent accent-primary"
                  />
                  <span className="font-gilroy text-[13px] text-text-secondary">
                    Save card for future deposits
                  </span>
                </label>
              )}
              {/* Add card without depositing — only if provider supports card verification */}
              {supportsCardVerification && savedCards.length < MAX_SAVED_CARDS && (
                <button
                  type="button"
                  onClick={handleAddCard}
                  disabled={isVerifying}
                  className="w-full mt-1 py-2 rounded-[6px] border border-[#FFFFFF14] bg-transparent font-gilroy font-semibold text-[12px] text-text-secondary hover:text-white hover:border-[#FFFFFF29] transition-colors disabled:opacity-50"
                >
                  {isVerifying ? "Verifying..." : "Add Card Without Depositing"}
                </button>
              )}
            </>
          )}
        </div>
      )}

      {/* Billing Address Section — not needed for Praxis (collected at registration) */}
      {!isPraxis && (
        <div className="flex flex-col gap-3 p-4 bg-elevation-dark rounded-[8px]">
          <button
            type="button"
            onClick={() => setShowBilling(!showBilling)}
            className="flex items-center justify-between w-full"
          >
            <span className="font-gilroy font-semibold text-[14px] text-white">
              Billing Address
            </span>
            <svg
              className={`w-4 h-4 text-text-secondary transition-transform ${showBilling ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {showBilling && (
            <div className="flex flex-col gap-3">
              <Input
                control={control}
                name="billingStreet1"
                size="md"
                label="Street Address"
                placeholder="123 Main St"
              />
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    control={control}
                    name="billingCity"
                    size="md"
                    label="City"
                    placeholder="City"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    control={control}
                    name="billingState"
                    size="md"
                    label="State"
                    placeholder="State"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    control={control}
                    name="billingPostcode"
                    size="md"
                    label="Postal Code"
                    placeholder="12345"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    control={control}
                    name="billingCountry"
                    size="md"
                    label="Country"
                    placeholder="US"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      </>}

      {/* Security Notice */}
      <div className="flex items-center gap-2 py-2 px-3 rounded-[8px] bg-primary/10">
        <WarningIcon />
        <span className="font-gilroy font-semibold text-[12px] leading-[16px] text-primary">
          {isRillpay
            ? "You will be redirected to complete your bank transfer"
            : isKlyme
            ? "Select your bank and securely authorize the payment"
            : isHutch
            ? "You will be redirected to your bank\u2019s secure payment page"
            : isMifinity
            ? "You will be redirected to Mifinity\u2019s secure payment form"
            : usingSavedCard
              ? "Paying with your saved card \u2014 no card details are transmitted"
              : isPraxis
                ? "Your card details are entered in a secure PCI-compliant form and never touch our servers"
                : "Your card details are securely processed and never stored"}
        </span>
      </div>

      {/* Submit Button */}
      <Button
        variant={ButtonVariantEnum.Primary}
        size={ButtonSizeEnum.Large}
        fullWidth
        onClick={onSubmit}
        isLoading={isLoading}
        isDisabled={!isValid || isLoading}
      >
        {Number(amount) > 0
          ? `Deposit ${symbol}${Number(amount).toFixed(2)}`
          : "Deposit"}
      </Button>
    </div>
  );
};

export default FiatDepositContent;
