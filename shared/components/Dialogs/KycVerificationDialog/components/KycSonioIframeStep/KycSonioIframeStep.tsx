"use client";

import { FC, useEffect, useRef } from "react";
import { pollSonioStatus } from "@/shared/actions/user.actions";

interface IProps {
  startUrl: string;
  onComplete: () => void;
  onError: () => void;
}

const KycSonioIframeStep: FC<IProps> = ({ startUrl, onComplete }) => {
  const pollRef = useRef<NodeJS.Timeout | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    // Poll backend for session completion (webhook-driven)
    const poll = async () => {
      if (completedRef.current) return;
      try {
        const res = await pollSonioStatus();
        if (res.ok && res.data) {
          const status = res.data.status;
          if (status === "APPROVED" || status === "REJECTED" || status === "PENDING") {
            completedRef.current = true;
            onComplete();
          }
        }
      } catch {
        // Continue polling
      }
    };

    pollRef.current = setInterval(poll, 5000);

    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col gap-3">
      <p className="font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99] text-center">
        Complete the verification process in the window below.
      </p>
      <div className="w-full rounded-lg overflow-hidden" style={{ height: "500px" }}>
        <iframe
          src={startUrl}
          className="w-full h-full border-0"
          allow="camera; microphone"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          title="Identity Verification"
        />
      </div>
    </div>
  );
};

export default KycSonioIframeStep;
