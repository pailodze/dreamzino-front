"use client";
import { FC, useEffect, useRef } from "react";
import CryptosSection from "@/shared/components/Wallet/components/CryptosSection/CryptosSection";
import { useWallet } from "@/shared/components/Wallet/hooks/use-wallet-hook/use-wallet-hook";
import Dialog from "@/shared/components/Dialogs/Dialog";
import Drawer from "@/shared/components/Drawers/Drawer";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import DepositContent from "@/shared/components/Wallet/components/DepositContent/DepositContent";
import { useViewport } from "@/shared/hooks/use-viewport-hook";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import useWalletStore from "@/shared/stores/wallet.store";

const DepositDialog: FC<IDialogProps> = (props) => {
  useWallet();
  const { isMobile } = useViewport();
  const { selectedCryptoName } = useWalletStore();
  const hasTrackedDepositInitiated = useRef(false);

  // Track deposit_initiated when dialog opens
  useEffect(() => {
    if (props.isOpen && !hasTrackedDepositInitiated.current) {
      hasTrackedDepositInitiated.current = true;
      gtag.capture('deposit_initiated', {
        currency: selectedCryptoName || 'unknown',
        payment_method: 'crypto',
      });
      amp.capture('deposit_initiated', {
        currency: selectedCryptoName || 'unknown',
        payment_method: 'crypto',
      });
    }
    if (!props.isOpen) {
      hasTrackedDepositInitiated.current = false;
    }
  }, [props.isOpen, selectedCryptoName]);

  const content = (
    <div className="flex flex-col gap-4">
      <CryptosSection />
      <DepositContent />
    </div>
  );

  if (isMobile) {
    return (
      <Drawer
        placement="bottom"
        size="full"
        title="Deposit"
        id={props.id}
        isOpen={props.isOpen}
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Dialog
      size="xl"
      placement="top-center"
      hideCloseButton={true}
      classNames={{ body: '!gap-4' }}
      isOpen={props.isOpen}
      id={props.id}
      title="Deposit"
      className="max-w-[429px]"
    >
      {content}
    </Dialog>
  );
};

export default DepositDialog;
