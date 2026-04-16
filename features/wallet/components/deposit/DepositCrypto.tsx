"use client";

import { FC } from "react";
import useWalletStore from "../../stores/wallet";
import { MOCK_CRYPTOS } from "../../mocks/cryptos";
import { getNetworksForCrypto } from "../../mocks/networks";
import MethodFormShell from "../common/MethodFormShell";
import MinMaxBadge from "../common/MinMaxBadge";
import CryptoSelect from "../common/CryptoSelect";
import NetworkSelect from "../common/NetworkSelect";
import AddressDisplay from "../common/AddressDisplay";
import SupportLink from "../common/SupportLink";

const DepositCrypto: FC = () => {
  const { selectedCryptoSlug, selectedNetworkId, selectCrypto, selectNetwork } = useWalletStore();
  const networks = selectedCryptoSlug ? getNetworksForCrypto(selectedCryptoSlug) : [];
  const network = networks.find((n) => n.id === selectedNetworkId);

  return (
    <div className="flex flex-col gap-4">
      <MethodFormShell>
        <MinMaxBadge min={10} max={5000} />
        <CryptoSelect cryptos={MOCK_CRYPTOS} selected={selectedCryptoSlug} onSelect={selectCrypto} />
        {networks.length > 0 && (
          <NetworkSelect networks={networks} selected={selectedNetworkId} onSelect={selectNetwork} />
        )}
      </MethodFormShell>
      {network && (
        <AddressDisplay address={network.depositAddress} tag={network.depositTag} />
      )}
      <SupportLink />
    </div>
  );
};

export default DepositCrypto;
