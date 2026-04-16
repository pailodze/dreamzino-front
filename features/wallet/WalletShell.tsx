"use client";

import { FC } from "react";
import { useViewport } from "@/hooks/use-viewport";
import { IDialogProps } from "@/types/dialog-props";
import WalletDialog from "./components/WalletDialog";
import WalletDrawer from "./components/WalletDrawer";
import type { WalletTab } from "./types/flow";

interface Props extends IDialogProps {
  initialTab?: WalletTab;
  initialMethodId?: string;
}

const WalletShell: FC<Props> = (props) => {
  const { isMobile } = useViewport();

  return isMobile ? <WalletDrawer {...props} /> : <WalletDialog {...props} />;
};

export default WalletShell;
