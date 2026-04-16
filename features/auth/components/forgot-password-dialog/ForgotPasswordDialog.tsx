import { FC, useState } from "react";
import { IDialogProps } from "@/types/dialog-props";
import { useForm } from "react-hook-form";
import { IForgotPasswordForm } from "@/features/auth/types/forgot-password-dialog/forgot-password-form";
import { userService } from "@/features/profile/services/user";
import { addToast } from "@heroui/toast";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { show as showIntercom } from "@intercom/messenger-js-sdk";
import Dialog from "@/features/dialogs/components/Dialog";
import TextInput from "@/components/ui/inputs/TextInput";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { DialogsEnum } from "@/types/dialogs";
import { useTranslations } from "next-intl";
import LiveChatIcon from "@/components/ui/icons/LiveChatIcon";
import MailIcon from "@/components/ui/icons/MailIcon";

const ForgotPasswordDialog: FC<IDialogProps> = (props) => {
    const {
        control,
        formState: { isValid },
        handleSubmit,
        getValues,
    } = useForm<IForgotPasswordForm>();
    const { close, open } = useDialog();
    const tAuth = useTranslations('auth');
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const compactInputWrapper =
        "!h-[48px] !min-h-[48px] !py-2 md:!px-4 max-md:!px-3 !gap-0 !rounded-[12px] border-secondary-stroke";
    const compactInputClasses = {
        inputWrapper: compactInputWrapper,
        input: "!h-auto !py-0",
    };

    const onSubmit = async (values: IForgotPasswordForm) => {
        setIsLoading(true);
        try {
            const res = await userService.requestForgotPassword(values);

            if (res.ok) {
                addToast({
                    title: tAuth('emailSentSuccess'),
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
        } catch {
            addToast({ title: "Something went wrong. Please try again.", color: "danger" });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSwitchToSignUp = () => {
        close(props.id);
        open(DialogsEnum.AuthDialog, { authType: "sign-up" });
    };

    const handleResend = async () => {
        const email = getValues("email");
        if (!email) return;
        setIsResending(true);
        try {
            const res = await userService.requestForgotPassword({ email });
            if (res.ok) {
                addToast({
                    title: tAuth('emailSentSuccess'),
                    color: "success",
                });
            } else {
                Object.entries(res.errors).map(([, value]) => {
                    addToast({ title: value[0], color: "danger" });
                });
            }
        } catch {
            addToast({ title: "Something went wrong. Please try again.", color: "danger" });
        } finally {
            setIsResending(false);
        }
    };

    const handleLiveChat = () => {
        showIntercom();
    };

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title="Password recovery"
            className="max-w-[584px] md:!rounded-[26px] max-md:!m-0 max-md:!w-full max-md:!max-w-full max-md:!rounded-b-none max-md:!rounded-t-[32px]"
            classNames={{ wrapper: "max-md:!items-end" }}
            bodyClassName="md:!gap-8 max-md:!gap-[72px] max-md:!px-3 max-md:!pt-4 max-md:!pb-12"
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-[72px]">
                    <div className="flex flex-col gap-2">
                        <TextInput
                            name="email"
                            control={control}
                            placeholder="E-mail"
                            label=""
                            type="email"
                            startContent={
                                <span className="flex items-center justify-center w-[18px] h-[14px] flex-shrink-0 mr-[6px]">
                                    <MailIcon />
                                </span>
                            }
                            classNames={compactInputClasses}
                        />
                        <p className="font-montserrat font-semibold md:text-[12.8px] md:leading-[1.4em] max-md:text-[10px] max-md:leading-[1.6em] text-secondary">
                            Enter your registered email address and we&apos;ll send you a verification code.
                        </p>
                    </div>

                    <div className="flex flex-col md:gap-[18px] max-md:gap-7">
                        {isSubmitted ? (
                            <div className="flex md:flex-row md:justify-center md:gap-4 max-md:flex-col-reverse max-md:gap-4 max-md:self-stretch">
                                <button
                                    type="button"
                                    onClick={handleLiveChat}
                                    className="flex items-center justify-center gap-[10px] border border-secondary-stroke rounded-full py-3 md:px-12 font-montserrat font-semibold text-[14px] leading-[21px] text-secondary cursor-pointer hover:bg-secondary-stroke/40 transition-colors max-md:w-full"
                                >
                                    <LiveChatIcon />
                                    Live Chat
                                </button>

                                <Button
                                    variant={ButtonVariantEnum.Secondary}
                                    size={ButtonSizeEnum.Medium}
                                    type="button"
                                    onClick={handleResend}
                                    isLoading={isResending}
                                    className="!h-auto !min-h-0 !py-3 !px-12 !text-[14px] !leading-[21px] md:!w-[187px] max-md:!w-full [text-shadow:0_1px_4px_rgba(0,0,0,0.25)]"
                                >
                                    Resend
                                </Button>
                            </div>
                        ) : (
                            <div className="flex md:justify-center max-md:self-stretch">
                                <Button
                                    variant={ButtonVariantEnum.Secondary}
                                    size={ButtonSizeEnum.Medium}
                                    type="submit"
                                    isLoading={isLoading}
                                    isDisabled={!isValid}
                                    className="!h-auto !min-h-0 !py-3 !px-12 !text-[14px] !leading-[21px] [text-shadow:0_1px_4px_rgba(0,0,0,0.25)] max-md:!w-full"
                                >
                                    Send
                                </Button>
                            </div>
                        )}

                        <p className="text-center font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-secondary">
                            Don&apos;t have an account?{' '}
                            <button
                                type="button"
                                onClick={handleSwitchToSignUp}
                                className="text-primary cursor-pointer"
                            >
                                Sign Up
                            </button>
                        </p>
                    </div>
                </div>
            </form>
        </Dialog>
    );
};

export default ForgotPasswordDialog;
