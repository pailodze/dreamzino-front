"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fiatDepositService } from "@/shared/services/fiat-deposit.service";
import { IFiatDepositResponse } from "@/shared/types/interfaces/fiat-deposit.interface";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import Link from "next/link";

export default function DepositCallbackPage() {
  const searchParams = useSearchParams();
  const [result, setResult] = useState<IFiatDepositResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Klyme/Hutch redirect: ?uuid=X&status=1&status_code=ACCC
    const uuid = searchParams.get("uuid");
    const status = searchParams.get("status");

    if (uuid && status !== null) {
      const statusNum = parseInt(status);
      const statusCode = searchParams.get("status_code") || "";
      const isSuccess = statusNum === 1;
      const isPending = statusNum === 2;

      setResult({
        status: isSuccess ? "SUCCESS" : isPending ? "PENDING" : "FAILED",
        amount: 0,
        orderId: uuid,
        errorDescription: isPending
          ? "Your payment is being processed by your bank. Balance will update shortly."
          : !isSuccess
            ? `Payment failed (${statusCode})`
            : undefined,
      } as IFiatDepositResponse);
      setIsLoading(false);
      return;
    }

    // Qashpay/standard redirect: ?resourcePath=X
    const resourcePath = searchParams.get("resourcePath");
    if (!resourcePath) {
      setError("Invalid callback: missing resource path");
      setIsLoading(false);
      return;
    }

    fiatDepositService
      .handleCallback(resourcePath)
      .then((res) => {
        if (res.ok && res.data) {
          setResult(res.data);
        } else {
          setError("Failed to verify payment status");
        }
      })
      .catch(() => {
        setError("Network error while verifying payment");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="font-gilroy font-semibold text-[16px] text-white">
          Verifying your payment...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <span className="font-gilroy font-semibold text-[18px] text-white">{error}</span>
        <Link href="/">
          <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}>
            Return to Casino
          </Button>
        </Link>
      </div>
    );
  }

  const isSuccess = result?.status === "SUCCESS";
  const isPending = result?.status === "PENDING";

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className={`flex items-center justify-center w-16 h-16 rounded-full ${isSuccess ? "bg-green-500/20" : isPending ? "bg-yellow-500/20" : "bg-red-500/20"}`}>
        {isSuccess ? (
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ) : isPending ? (
          <svg className="w-8 h-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="font-gilroy font-bold text-[24px] text-white">
          {isSuccess ? "Deposit Successful!" : isPending ? "Payment Processing" : "Deposit Failed"}
        </span>
        {result?.amount && (
          <span className="font-gilroy font-semibold text-[16px] text-text-secondary">
            {isSuccess ? `$${result.amount.toFixed(2)} has been added to your balance` : `Your payment of $${result.amount.toFixed(2)} was declined`}
          </span>
        )}
        {!isSuccess && result?.errorDescription && (
          <span className="font-gilroy text-[14px] text-text-secondary">
            {result.errorDescription}
          </span>
        )}
      </div>

      <Link href="/">
        <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}>
          Return to Casino
        </Button>
      </Link>
    </div>
  );
}
