import { FC, ReactNode } from "react";
import SocketProvider from "@/app/providers/SocketProvider";
import AffiliateDataProvider from "@/features/affiliate/affiliate-provider/AffiliateDataProvider";
import DialogsProvider from "@/features/dialogs/provider";
import PwaProvider from "@/app/providers/PwaProvider";
import AuthProvider from "@/features/auth/provider";
import FingerprintProvider from "@/features/auth/fingerprint-provider";
import { ITransaction } from "@/types/transaction";

interface Props {
  children: ReactNode;
  transactions: ITransaction[];
  isAuthorized: boolean;
}

const Providers: FC<Props> = ({ children, transactions, isAuthorized }) => {
  return (
    <FingerprintProvider>
      <SocketProvider transactions={transactions}>
        <AffiliateDataProvider>
          <DialogsProvider>
            <AuthProvider isAuthorized={isAuthorized}>
              <PwaProvider>{children}</PwaProvider>
            </AuthProvider>
          </DialogsProvider>
        </AffiliateDataProvider>
      </SocketProvider>
    </FingerprintProvider>
  );
};

export default Providers;
