"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { MOCK_CRYPTOS } from "../../mocks/cryptos";
import { getNetworksForCrypto } from "../../mocks/networks";
import MethodFormShell from "../common/MethodFormShell";
import MinMaxBadge from "../common/MinMaxBadge";
import CryptoDropdown from "@/components/ui/inputs/CryptoDropdown";
import NetworkDropdown from "@/components/ui/inputs/NetworkDropdown";
import AddressDisplay from "../common/AddressDisplay";
import SupportLink from "../common/SupportLink";

const DepositCrypto: FC = () => {
  const { selectedCryptoSlug, selectedNetworkId, selectCrypto, selectNetwork } = useWalletStore();
  const networks = selectedCryptoSlug ? getNetworksForCrypto(selectedCryptoSlug) : [];
  const network = networks.find((n) => n.id === selectedNetworkId);

  const handleSelectCrypto = (slug: string) => {
    selectCrypto(slug);
    const next = getNetworksForCrypto(slug);
    if (next.length > 0) selectNetwork(next[0].id);
  };

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <MinMaxBadge min={10} max={5000} />
        <div className="flex items-center gap-4">
            <CryptoDropdown cryptos={MOCK_CRYPTOS} selected={selectedCryptoSlug} onSelect={handleSelectCrypto} />
            {networks.length > 0 && (
              <NetworkDropdown networks={networks} selected={selectedNetworkId} onSelect={selectNetwork} />
            )}
        </div>
      </MethodFormShell>
      {network && (
        <AddressDisplay address={network.depositAddress} tag={network.depositTag} />
      )}
      <SupportLink />
    </div>
  );
};

export default DepositCrypto;
