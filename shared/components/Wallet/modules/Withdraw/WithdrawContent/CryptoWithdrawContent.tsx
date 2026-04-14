"use client";
import { FC } from "react";
import { useWithdraw } from "@/shared/components/Wallet/hooks/use-wallet-hook/use-withdraw-hook";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import WithdrawCredentials from "@/shared/components/Wallet/modules/Withdraw/components/WithdrawCredentials/WithdrawCredentials";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";

const CryptoWithdrawContent: FC = () => {
  const {
    withdrawalFunds,
    control,
    setValue,
    isValid,
    onPreviewWithdraw,
    isLoading,
    isEnteredAmountLocked,
  } = useWithdraw();
  return (
    <form className="h-full" onSubmit={onPreviewWithdraw}>
      <div className="flex flex-col gap-4">
        <WithdrawCredentials
          control={control}
          withdrawalFunds={withdrawalFunds?.data}
          setValue={setValue}
        />
        <Button
          type="submit"
          variant={ButtonVariantEnum.Primary  }
          size={ButtonSizeEnum.Large}
          isDisabled={!isValid || isEnteredAmountLocked}
          isLoading={isLoading}
        >
          Preview Withdraw
        </Button>
      </div>
    </form>
  );
};

export default CryptoWithdrawContent;
