import { FC, useState } from "react";
import { IDialogProps } from "@/types/dialog-props";
import { useForm } from "react-hook-form";
import { IForgotPasswordForm } from "@/features/auth/components/auth/ForgotPasswordDialog/types/interfaces/forgot-password-form.interface";
import { userService } from "@/features/profile/services/user";
import { addToast } from "@heroui/toast";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import Input from "@/components/ui/input/Input";
import { Button } from "@heroui/button";
import PasswordLinkSentIcon from "@/components/ui/icons/PasswordLinkSentIcon";

const ForgotPasswordDialog: FC<IDialogProps> = (props) => {
  const {
    control,
    formState: { isValid },
    handleSubmit,
  } = useForm<IForgotPasswordForm>();
  const { close } = useDialog();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const description = "Please enter your email address. You will receive a link to reset password and set new one.";

  const onSubmit = async (values: IForgotPasswordForm) => {
    setIsLoading(true);
    const res = await userService.requestForgotPassword(values);

    if (res.ok) {
      addToast({
        title: "Email sent successfully",
        description: "Please check your email",
        color: "success",
      });
      setIsSubmitted(true);
    } else {
      Object.entries(res.errors).map(([, value]) => {
        addToast({
          title: value[0],
          color: "danger",
        });
      });
    }

    setIsLoading(false);
  };

  const onClose = () => {
    close(props.id);
  };

  return (
    <Dialog
      id={props.id}
      isOpen={props.isOpen}
      title="Forgot Password"
      description={!isSubmitted ? description : undefined}
      className={isSubmitted ? "max-w-[359px]" : "max-w-[359px]"}
    >
      {!isSubmitted ? (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-5">
          <Input
            placeholder="Enter your email"
            label="Email"
            name="email"
            control={control}
            type="email"
          />
          <Button
            type="submit"
            isLoading={isLoading}
            isDisabled={!isValid}
            className="w-full py-2.5 px-4 rounded-[12px] min-h-12 h-12 bg-primary font-gilroy font-semibold text-[14px] leading-[24px] text-black"
          >
            Reset Password
          </Button>
        </form>
      ) : (
        <div className="flex flex-col items-center gap-8">
          <PasswordLinkSentIcon />
          <div className="flex flex-col items-center gap-2">
            <h2 className="font-gilroy font-bold text-center text-[18px] leading-[24px] text-white">
              Password reset link sent
            </h2>
            <p className="font-gilroy font-semibold text-center text-[14px] leading-[18px] text-[#FFFFFFB2]">
              Please check your email inbox and follow the link provided to reset your password and regain access to your account.     
            </p>
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default ForgotPasswordDialog;
