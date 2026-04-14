"use client";

import useSWR, { mutate } from "swr";
import useWalletStore from "@/shared/stores/wallet.store";
import useWithdrawFormStore from "@/shared/stores/withdraw-form.store";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IUserWithdrawalFunds } from "@/shared/types/interfaces/user-withdrawal-funds.interface";
import { useEffect, useMemo, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { userService } from "@/shared/services/user.service";
import { addToast } from "@heroui/toast";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

export interface IRequestWithdrawForm {
  address: string;
  amount: number;
  tag?: string;
  cryptoName: string;
  cryptoNetworkName: string;
}

const validationSchema = yup.object({
  address: yup.string().required(),
  amount: yup.number().required().positive(),
  tag: yup.string().optional(),
  cryptoName: yup.string().required(),
  cryptoNetworkName: yup.string().required(),
});

export const useWithdraw = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { getSelectedNetwork, getSelectedCrypto } = useWalletStore();
  const { open, close } = useDialog();
  const withdrawFormStore = useWithdrawFormStore();
  const initialized = useRef(false);

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { isValid },
    reset,
    trigger,
  } = useForm<IRequestWithdrawForm>({
    resolver: yupResolver(validationSchema),
    mode: "onChange",
    defaultValues: {
      address: withdrawFormStore.address,
      amount: withdrawFormStore.amount,
      tag: withdrawFormStore.tag,
    },
  });

  const crypto = getSelectedCrypto();
  const network = getSelectedNetwork();

  const { data: withdrawalFunds } = useSWR(
    crypto ? `user/withdrawable-funds/${crypto.shortName}` : null,
    baseFetch<IUserWithdrawalFunds>,
  );

  // Initialize form with store values on mount and trigger validation
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const hasStoredValues = withdrawFormStore.address || withdrawFormStore.amount > 0;
    if (hasStoredValues) {
      setValue("address", withdrawFormStore.address);
      setValue("amount", withdrawFormStore.amount);
      setValue("tag", withdrawFormStore.tag);
      // Trigger validation for all fields after setting values
      trigger();
    }
  }, [setValue, trigger, withdrawFormStore]);

  useEffect(() => {
    if (!crypto || !network) return;
    setValue("cryptoName", crypto.name);
    setValue("cryptoNetworkName", network.name);
    trigger(["cryptoName", "cryptoNetworkName"]);
  }, [crypto, network, setValue, trigger]);

  // Sync form values to store
  const address = watch("address");
  const watchedAmount = watch("amount");
  const tag = watch("tag");

  useEffect(() => {
    withdrawFormStore.setFormValues({
      address,
      amount: watchedAmount,
      tag,
    });
  }, [address, watchedAmount, tag]);

  // Reset amount and address when crypto changes
  const prevCryptoName = useRef(crypto?.name);
  useEffect(() => {
    if (crypto?.name && prevCryptoName.current && prevCryptoName.current !== crypto.name) {
      setValue("amount", 0);
      setValue("address", "");
      withdrawFormStore.setFormValues({ amount: 0, address: "" });
    }
    prevCryptoName.current = crypto?.name;
  }, [crypto?.name, setValue]);

  // Sync crypto and network selection to store
  useEffect(() => {
    if (crypto?.name) {
      withdrawFormStore.setCryptoName(crypto.name);
    }
  }, [crypto?.name]);

  useEffect(() => {
    if (network?.name) {
      withdrawFormStore.setNetworkName(network.name);
    }
  }, [network?.name]);

  const amount = watch("amount");
  const isAmountLowerThanMinimum = useMemo(() => {
    return amount ? amount < (network?.minWithdrawalAmount || 0) : false;
  }, [amount, network?.minWithdrawalAmount]);

  const isEnteredAmountLocked = useMemo(() => {
    if (!withdrawalFunds?.data.availableFunds) return true;
    if (!withdrawalFunds.data.lockedFunds) return false;
    if (amount > withdrawalFunds.data.availableFunds) return true;
    return false;
  }, [
    amount,
    withdrawalFunds?.data.availableFunds,
    withdrawalFunds?.data.lockedFunds,
  ]);

  const withdrawAmount = useMemo(() => {
    if (!network) return 0;
    const calculatedAmountAfterFee = Number(amount - network.feeAmount);
    return calculatedAmountAfterFee < 0 || !calculatedAmountAfterFee
      ? 0
      : calculatedAmountAfterFee;
  }, [network, amount]);

  const onLockedFundsClick = () => {
    // TODO: Implement locked funds dialog
  };

  const submitWithdraw = async (values: IRequestWithdrawForm): Promise<boolean> => {
    setIsLoading(true);
    const crypto = getSelectedCrypto();
    const network = getSelectedNetwork();

    try {
      const res = await userService.requestWithdraw(values);

      if (res.ok) {
        mutate("user/balances");
        if (crypto) {
          mutate(`user/withdrawable-funds/${crypto.shortName}`);
        }

        // Track successful withdrawal
        const eventData = {
          currency: values.cryptoName,
          amount: values.amount,
          network: values.cryptoNetworkName,
        };
        gtag.capture('withdraw_completed', eventData);
        amp.capture('withdraw_completed', eventData);

        // Check KYC status after successful withdrawal request
        const kycRes = await userService.getKycStatus();
        if (kycRes.ok && kycRes.data && !kycRes.data.verified) {
          open(DialogsEnum.KycVerificationDialog, {});
        }

        return true;
      } else {
        const errorMessage = (res as any).message || "Something went wrong";

        // Track failed withdrawal
        const eventData = {
          currency: values.cryptoName,
          error_reason: errorMessage,
        };
        gtag.capture('withdraw_failed', eventData);
        amp.capture('withdraw_failed', eventData);

        addToast({
          title: errorMessage,
          color: "danger",
        });
        return false;
      }
    } catch (error) {
      // Track network error
      const eventData = {
        currency: values.cryptoName,
        error_reason: 'network_error',
      };
      gtag.capture('withdraw_failed', eventData);
      amp.capture('withdraw_failed', eventData);

      addToast({
        title: "Network error. Please try again.",
        color: "danger",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const onPreviewWithdraw = (values: IRequestWithdrawForm) => {
    if (!network || !crypto) return;

    close(DialogsEnum.WithdrawDialog, false);

    setTimeout(() => {
      open(DialogsEnum.PreviewWithdrawDialog, {
        onConfirm: async () => {
          return await submitWithdraw(values);
        },
      });
    }, 350);
  };

  return {
    withdrawalFunds,
    digitsInfo: crypto?.digitsInfo,
    control,
    setValue,
    withdrawAmount,
    amount: watch("amount"),
    fee: getSelectedNetwork()?.feeAmount || 0,
    isValid,
    onPreviewWithdraw: handleSubmit(onPreviewWithdraw),
    isLoading,
    isAmountLowerThanMinimum,
    onLockedFundsClick,
    isEnteredAmountLocked,
  };
};
