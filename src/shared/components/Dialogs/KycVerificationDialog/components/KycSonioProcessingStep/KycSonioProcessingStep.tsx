"use client";

import { FC, useEffect, useRef, useState } from "react";
import { pollSonioStatus } from "@/shared/actions/user.actions";
import KycSecurityIcon from "@/shared/components/Icons/KycSecurityIcon";
import KycButton from "../KycButton/KycButton";

interface IProps {
  onStatusUpdate: (status: string) => void;
  onClose: () => void;
}

const KycSonioProcessingStep: FC<IProps> = ({ onStatusUpdate, onClose }) => {
  const [message, setMessage] = useState("Processing your verification...");
  const [isPolling, setIsPolling] = useState(true);
  const pollCountRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const poll = async () => {
      pollCountRef.current++;

      try {
        const res = await pollSonioStatus();
        if (res.ok && res.data) {
          const status = res.data.status;

          if (status === "APPROVED") {
            setMessage("Verification approved!");
            setIsPolling(false);
            onStatusUpdate(status);
            return;
          } else if (status === "REJECTED") {
            setMessage("Verification was not successful. You can try again.");
            setIsPolling(false);
            onStatusUpdate(status);
            return;
          } else if (status === "PENDING") {
            setMessage("Your verification has been submitted and is under review.");
            setIsPolling(false);
            onStatusUpdate(status);
            return;
          }
        }
      } catch {
        // Silently continue polling
      }

      // Stop after 12 attempts (60 seconds at 5s intervals)
      if (pollCountRef.current >= 12) {
        setMessage(
          "Your verification has been submitted. You'll be notified when the review is complete.",
        );
        setIsPolling(false);
      }
    };

    intervalRef.current = setInterval(poll, 5000);

    // Initial poll
    poll();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onStatusUpdate]);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center flex-col gap-3 w-full">
        <KycSecurityIcon />
        {isPolling && (
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        )}
        <h2 className="font-gilroy font-bold text-[20px] leading-[24px] text-white">
          {isPolling ? "Verifying..." : "Submitted"}
        </h2>
        <p className="font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99] text-center">
          {message}
        </p>
      </div>
      {!isPolling && (
        <KycButton onPress={onClose}>Got It</KycButton>
      )}
    </div>
  );
};

export default KycSonioProcessingStep;
