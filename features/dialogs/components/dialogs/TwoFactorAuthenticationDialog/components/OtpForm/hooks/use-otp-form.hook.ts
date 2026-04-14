"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ITotpForm } from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/OtpForm/types/interfaces/totp-form.interface";
import { yupResolver } from "@hookform/resolvers/yup";
import { otpFormValidationSchema } from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/OtpForm/validations/otp-form.validation";
import { setTotp } from "@/features/auth/actions";

export const useOtpForm = (onSuccess: () => void) => {
  const [isLoading, setIsLoading] = useState(false);

  const { control, formState, handleSubmit, setError } = useForm<ITotpForm>({
    resolver: yupResolver(otpFormValidationSchema),
  });

  const onSubmit = async (values: ITotpForm) => {
    const res = await setTotp(values.totpCode);

    if (res.ok) {
      onSuccess();
    } else {
      setError("totpCode", { message: "One Time Code Is Invalid" });
    }

    setIsLoading(false);
  };

  return { isLoading, control, formState, handleSubmit, setError, onSubmit };
};
