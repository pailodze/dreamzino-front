"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { MOCK_CRYPTOS } from "../../mocks/cryptos";
import { MOCK_NETWORKS } from "../../mocks/networks";
import SubmitButton from "../common/SubmitButton";

const Row: FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex items-center justify-between py-2">
    <span className="font-montserrat text-[12.8px] text-secondary-icon">{label}</span>
    <span className="font-montserrat font-semibold text-[14px] text-white">{value}</span>
  </div>
);

const WithdrawPreview: FC = () => {
  const { addressInput, amountInput, selectedCryptoSlug, selectedNetworkId, submit, isSubmitting, goTo } = useWalletStore();
  const crypto = MOCK_CRYPTOS.find((c) => c.slug === selectedCryptoSlug);
  const network = MOCK_NETWORKS.find((n) => n.id === selectedNetworkId);
  const amount = parseFloat(amountInput) || 0;
  const fee = network?.feeAmount ?? 0;

  return (
    <div className="flex flex-col gap-4 px-4">
      <div className="flex flex-col rounded-xl bg-card-mid p-4 divide-y divide-secondary-stroke">
        <Row label="Currency" value={crypto?.shortName ?? "—"} />
        <Row label="Network" value={network?.name ?? "—"} />
        <Row label="Amount" value={`${amount} ${crypto?.shortName ?? ""}`} />
        <Row label="Fee" value={`${fee} ${crypto?.shortName ?? ""}`} />
        <Row label="You receive" value={`${Math.max(0, amount - fee)} ${crypto?.shortName ?? ""}`} />
        <Row label="Destination" value={addressInput ? `${addressInput.slice(0, 8)}...${addressInput.slice(-6)}` : "—"} />
      </div>
      <div className="flex flex-col gap-2">
        <SubmitButton label="Confirm Withdrawal" onClick={submit} isLoading={isSubmitting} />
        <button
          type="button"
          onClick={() => goTo("method-form")}
          className="w-full py-3 font-montserrat font-semibold text-[14px] text-secondary hover:text-white transition-colors"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default WithdrawPreview;
