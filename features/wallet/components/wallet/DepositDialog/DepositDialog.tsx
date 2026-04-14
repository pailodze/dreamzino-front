"use client";
import { FC, useEffect, useRef } from "react";
import CryptosSection from "@/features/wallet/components/wallet/components/CryptosSection/CryptosSection";
import { useWallet } from "@/features/wallet/components/wallet/hooks/use-wallet-hook/use-wallet-hook";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import Drawer from "@/features/dialogs/components/drawers/Drawer";
import { IDialogProps } from "@/types/dialog-props";
import DepositContent from "@/features/wallet/components/wallet/components/DepositContent/DepositContent";
import { useViewport } from "@/hooks/use-viewport";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import useWalletStore from "@/features/wallet/stores/wallet";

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
