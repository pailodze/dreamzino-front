"use client";

import { FC } from "react";
import { IDialogProps } from "@/types/dialog-props";
import ContentDrawer from "@/features/wallet/components/wallet/WalletDrawer/components/ContentDrawer/ContentDrawer";
import FiatDepositContent from "@/features/wallet/components/wallet/modules/FiatDeposit/FiatDepositContent/FiatDepositContent";
import DepositBonuses from "@/features/wallet/components/wallet/components/DepositBonuses/DepositBonuses";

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
