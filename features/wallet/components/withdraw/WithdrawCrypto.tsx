"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { MOCK_CRYPTOS } from "../../mocks/cryptos";
import MethodFormShell from "../common/MethodFormShell";
import AddressInput from "../common/AddressInput";
import CryptoDropdown from "@/components/ui/inputs/CryptoDropdown";
import SubmitButton from "../common/SubmitButton";
import SupportLink from "../common/SupportLink";

const WithdrawCrypto: FC = () => {
  const { addressInput, selectedCryptoSlug, selectCrypto, setField, goTo } = useWalletStore();

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <AddressInput value={addressInput} onChange={(v) => setField("addressInput", v)} />
        <CryptoDropdown cryptos={MOCK_CRYPTOS} selected={selectedCryptoSlug} onSelect={selectCrypto} />
      </MethodFormShell>
      <SubmitButton
        label="Withdraw"
        onClick={() => goTo("preview")}
        isDisabled={!addressInput || !selectedCryptoSlug}
      />
      <SupportLink />
    </div>
  );
};

export default WithdrawCrypto;
