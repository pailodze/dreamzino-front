"use client";

import { FC, useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "@heroui/button";
import { addToast } from "@heroui/toast";
import Input from "@/shared/components/Input/Input";
import { resendEmail, updateEmail, verifyEmailCode } from "@/shared/actions/user.actions";
import useAuthStore from "@/shared/stores/auth.store";

interface EmailVerificationContentProps {
  onSuccess: () => void;
  onBack?: () => void;
  showBackButton?: boolean;
  email?: string;
  shouldDisplayHeading?: boolean;
}

interface FormValues {
  email: string;
  code: string;
}

const schema = yup.object({
  email: yup.string().email("Please enter a valid email").required("Email is required"),
  code: yup.string().default(""),
});

const EmailVerificationContent: FC<EmailVerificationContentProps> = ({
  onSuccess,
  onBack,
  showBackButton = false,
  email: initialEmail = "",
  shouldDisplayHeading = false,
}) => {
  const { fetchUser } = useAuthStore();
  const [step, setStep] = useState<"email" | "code">("email");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const RESEND_TIMEOUT = 90;
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }, []);

  const form = useForm<FormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      email: initialEmail,
      code: "",
    },
  });

  const handleSendCode = async () => {
    const isEmailValid = await form.trigger("email");
    if (!isEmailValid) return;

    const currentEmail = form.getValues("email");
    const isEmailChanged = currentEmail !== initialEmail;

    setIsLoading(true);

    if (isEmailChanged) {
      const updateRes = await updateEmail(currentEmail);
      if (!updateRes.ok) {
        addToast({
          title: "Failed to update email",
          color: "danger",
        });
        setIsLoading(false);
        return;
      }
      fetchUser();
    }

    const res = await resendEmail();
    if (res.ok) {
      setStep("code");
      setResendTimer(RESEND_TIMEOUT);
      addToast({
        title: "Verification code sent to your email",
        color: "success",
      });
    } else {
      addToast({
        title: "Failed to send verification code",
        color: "danger",
      });
    }
    setIsLoading(false);
  };

  const handleResendCode = async () => {
    if (resendTimer > 0) return;

    setIsResending(true);
    const res = await resendEmail();
    if (res.ok) {
      setResendTimer(RESEND_TIMEOUT);
      addToast({
        title: "Verification code resent",
        color: "success",
      });
    } else {
      addToast({
        title: "Failed to resend verification code",
        color: "danger",
      });
    }
    setIsResending(false);
  };

  const handleVerify = async () => {
    const code = form.getValues("code");
    if (!code || code.length !== 8) {
      addToast({
        title: "Please enter a valid 8-digit code",
        color: "danger",
      });
      return;
    }

    setIsLoading(true);
    const res = await verifyEmailCode(code);
    if (res.ok) {
      fetchUser();
      addToast({
        title: "Email verified successfully",
        color: "success",
      });
      onSuccess();
    } else {
      addToast({
        title: "Invalid verification code",
        color: "danger",
      });
    }
    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "email") {
      handleSendCode();
    } else {
      handleVerify();
    }
  };

  const email = form.watch("email");
  const code = form.watch("code");
  const isEmailValid = email && email.includes("@");
  const isCodeValid = code && code.length === 8;

  return (
    <div className="flex flex-col gap-5">
      {shouldDisplayHeading && (
        <div className="flex flex-col gap-1">
          <h2 className="font-gilroy font-extrabold text-[20px] leading-[24px] text-white">Verify Email Address</h2>
          <p className="font-gilroy font-semibold text-[12px] leading-[16px] text-[#FFFFFF99]">First you need to verify your email address we will send a small code </p>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          <Input
            name="email"
            control={form.control}
            label="Email Address"
            placeholder="Enter your email"
            type="email"
            isDisabled={step === "code"}
          />
          {step === "code" && (
            <Input
              name="code"
              control={form.control}
              label="Code"
              placeholder="Enter 8-digit code"
              type="text"
              endContent={
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={isResending || resendTimer > 0}
                  className="font-gilroy font-semibold text-[14px] leading-[18px] text-primary hover:opacity-80 disabled:opacity-50 whitespace-nowrap"
                >
                  {isResending ? "Sending..." : resendTimer > 0 ? `Resend (${formatTime(resendTimer)})` : "Resend"}
                </button>
              }
            />
          )}
          <div className={`flex gap-3 ${showBackButton ? "flex-row" : "flex-col"}`}>
            {showBackButton && onBack && (
              <Button
                type="button"
                onPress={onBack}
                className="min-h-12 h-12 w-full rounded-[8px] py-3 px-4 bg-[#FFFFFF1A] border border-[#FFFFFF80] backdrop-blur-[10px] font-gilroy text-[14px] leading-[24px] text-white font-semibold"
              >
                Go Back
              </Button>
            )}
            <Button
              type="submit"
              isLoading={isLoading}
              isDisabled={step === "email" ? !isEmailValid : !isCodeValid}
              className="w-full bg-primary text-black font-semibold h-12 font-gilroy text-[14px] leading-[24px] rounded-lg"
              
            >
              Continue
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EmailVerificationContent;
