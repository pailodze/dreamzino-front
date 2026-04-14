import { FC } from "react";
import { useWallet } from "@/features/wallet/components/wallet/hooks/use-wallet-hook/use-wallet-hook";
import WalletTab from "@/features/wallet/components/wallet/components/WalletTab";
import CryptosSection from "@/features/wallet/components/wallet/components/CryptosSection/CryptosSection";
import Drawer from "@/features/dialogs/components/drawers/Drawer";
import { IWalletProps } from "@/features/wallet/components/wallet/types/interfaces/wallet-props.interface";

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
