"use client";

import { FC } from "react";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import { IDialogProps } from "@/types/dialog-props";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import EmailVerificationContent from "@/features/verification/components/email-verification-content/EmailVerificationContent";

interface EmailVerificationDialogProps extends IDialogProps {
  email?: string;
}

const EmailVerificationDialog: FC<EmailVerificationDialogProps> = (props) => {
  const { close } = useDialog();

  const handleSuccess = () => {
    close(props.id);
  };

  return (
    <Dialog
      title="Verify Email Address"
      description="First you need to verify your email address. We will send a small code to your email."
      {...props}
      placement="center"
      className="max-w-[343px] !rounded-[16px]"
    >
      <EmailVerificationContent
        onSuccess={handleSuccess}
        showBackButton={false}
        email={props.email}
      />
    </Dialog>
  );
};

export default EmailVerificationDialog;
