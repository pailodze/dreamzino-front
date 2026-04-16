"use client";

import { FC } from "react";
import ModalButton from "./ModalButton";

interface Props {
  onClose: () => void;
  onVerify: () => void;
}

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="block">
    <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const UnverifiedScreen: FC<Props> = ({ onClose, onVerify }) => (
  <div className="mx-auto w-full max-w-[360px] bg-white rounded-[16px] p-4 flex flex-col items-center gap-8">
    <div className="flex flex-col items-center gap-[14px] w-full">
      <div className="flex items-start justify-end w-full">
        <h2 className="flex-1 font-alexandria font-semibold text-[16px] leading-[24px] text-card-mid text-center">
          Verification Required
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="shrink-0 size-[14px] text-card-mid/40 hover:text-card-mid transition-colors"
        >
          <CloseIcon />
        </button>
      </div>
      <p className="w-full font-alexandria font-normal text-[14px] leading-[21px] text-card-mid text-center">
        In order to withdraw, please verify your account.
      </p>
    </div>
    <div className="flex gap-3 items-center w-full">
      <ModalButton variant="cancel" onClick={onClose}>
        Cancel
      </ModalButton>
      <ModalButton variant="primary" onClick={onVerify}>
        Verify
      </ModalButton>
    </div>
  </div>
);

export default UnverifiedScreen;
