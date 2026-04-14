import { FC } from "react";
import { useWallet } from "@/features/wallet/hooks/use-wallet-hook/use-wallet-hook";
import WalletTab from "@/features/wallet/components/WalletTab";
import CryptosSection from "@/features/wallet/components/cryptos-section/CryptosSection";
import Drawer from "@/features/dialogs/components/drawers/Drawer";
import { IWalletProps } from "@/features/wallet/types/interfaces/wallet-props";

const WalletDrawer: FC<IWalletProps> = (props) => {
  useWallet(props.activeTab);
  return (
    <Drawer
      id={props.id}
      size={"full"}
      classNames={{
        body: "flex flex-col gap-6 md:gap-[30px]",
      }}
      isOpen={props.isOpen}
      header={{
        title: "Wallet",
      }}
    >
      <div className="flex flex-col gap-6">
        <WalletTab />
      </div>
      <CryptosSection />
    </Drawer>
  );
};

export default WalletDrawer;
