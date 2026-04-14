"use client";

import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import ContentDrawer from "@/shared/components/Wallet/WalletDrawer/components/ContentDrawer/ContentDrawer";
import FiatDepositContent from "@/shared/components/Wallet/modules/FiatDeposit/FiatDepositContent/FiatDepositContent";
import DepositBonuses from "@/shared/components/Wallet/components/DepositBonuses/DepositBonuses";

const FiatDepositDrawer: FC<IDialogProps> = (props) => {
  return (
    <ContentDrawer
      classNames={{ body: "!p-0" }}
      id={props.id}
      isOpen={props.isOpen}
    >
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 md:gap-10 py-6 px-4 md:px-10">
          <FiatDepositContent />
          <DepositBonuses />
        </div>
      </div>
    </ContentDrawer>
  );
};

export default FiatDepositDrawer;
