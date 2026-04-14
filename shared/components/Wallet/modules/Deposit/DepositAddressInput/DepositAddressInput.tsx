import { useMemo, useState } from "react";
import useSWR from "swr";
import useWalletStore from "@/shared/stores/wallet.store";
import CopyIcon from "@/shared/components/Icons/CopyIcon";
import { copyString } from "@/shared/helpers/copy-string";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IBalance } from "@/shared/types/interfaces/balance.interface";

const DepositAddressInput = () => {
  const { selectedCryptoNetworkName } = useWalletStore();
  const { data: balancesRes } = useSWR("user/balances", baseFetch<IBalance[]>);
  const balances = balancesRes?.data ?? [];
  const [isCopyHidden, setIsCopyHidden] = useState(false);

  const address = useMemo(() => {
    for (const balance of balances) {
      for (const network of balance.cryptoNetworks) {
        if (network.name === selectedCryptoNetworkName) {
          return network.address;
        }
      }
    }
    return "Generating Address...";
  }, [balances, selectedCryptoNetworkName]);

  const onDepositAddressCopyClick = () => {
      if (isCopyHidden) return;
      gtag.capture("copy_address");
      amp.capture("copy_address");
      copyString(address);
      setIsCopyHidden(true);
      setTimeout(() => setIsCopyHidden(false), 2500);
  }

  return (
   <div className="flex flex-col gap-1">
    <span className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">Deposit Address</span>
     <div className="flex items-center justify-between gap-3 py-2.5 px-3 bg-elevation min-h-[44px] rounded-[8px]">
      <div className="w-[252px] truncate h-fit">
        <span className="font-gilroy font-medium text-[12px] md:text-[14px] leading-[18px] text-[#FFFFFFCC]">
          {address}
        </span>
      </div>
      <div
        className={`cursor-pointer transition-opacity ${isCopyHidden ? "opacity-20 pointer-events-none" : "opacity-100"}`}
        onClick={onDepositAddressCopyClick}
      >
        <CopyIcon width="24" height="24" className="w-6 h-6 flex-shrink-0" />
      </div>
    </div>
   </div>
  );
};

export default DepositAddressInput;
