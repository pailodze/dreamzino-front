import { useMemo } from "react";
import { QRCodeCanvas } from "qrcode.react";
import useSWR from "swr";
import useWalletStore from "@/features/wallet/stores/wallet";
import { baseFetch } from "@/lib/base-fetch";
import { IBalance } from "@/types/balance";

const QrCode = () => {
  const { selectedCryptoNetworkName } = useWalletStore();
  const { data: balancesRes } = useSWR("user/balances", baseFetch<IBalance[]>);
  const balances = balancesRes?.data ?? [];

  const address = useMemo(() => {
    for (const balance of balances) {
      for (const network of balance.cryptoNetworks) {
        if (network.name === selectedCryptoNetworkName) {
          return network.address;
        }
      }
    }
    return "";
  }, [balances, selectedCryptoNetworkName]);

  return (
    <div className="bg-white p-[6px] rounded-[6px] w-fit">
      <QRCodeCanvas
        level='L'
        boostLevel={true}
        size={84}
        value={address}
      />
    </div>
  );
};

export default QrCode;
