import { FC } from "react";
import { useWallet } from "@/shared/components/Wallet/hooks/use-wallet-hook/use-wallet-hook";
import WalletTab from "@/shared/components/Wallet/components/WalletTab";
import CryptosSection from "@/shared/components/Wallet/components/CryptosSection/CryptosSection";
import Drawer from "@/shared/components/Drawers/Drawer";
import { IWalletProps } from "@/shared/components/Wallet/types/interfaces/wallet-props.interface";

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
