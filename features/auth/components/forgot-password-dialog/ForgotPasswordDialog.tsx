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

const LiveChatIcon = () => (
    <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M11.1635 0.00482076C9.37258 -0.0552774 7.60789 0.447798 6.11787 1.44323C4.44253 2.56329 3.21558 4.23802 2.65266 6.17307C2.50022 6.15446 2.31768 6.16267 2.10094 6.22397C1.2917 6.45386 0.683326 7.11668 0.409656 7.7007C0.0544326 8.46177 -0.095265 9.46861 0.0626427 10.5075C0.219456 11.5433 0.657054 12.3971 1.20439 12.9272C1.75338 13.4576 2.37324 13.63 2.989 13.5006C3.90579 13.3049 4.36036 13.1585 4.23201 12.3046L3.61078 8.16402C3.67387 7.03708 3.99811 5.94024 4.55789 4.96013C5.11766 3.98001 5.89765 3.14347 6.83625 2.51656C8.10117 1.67033 9.5996 1.24202 11.1207 1.2919C12.6417 1.34178 14.1089 1.86733 15.3156 2.79461C16.1488 3.43341 16.8339 4.24488 17.324 5.17334C17.8141 6.1018 18.0976 7.12529 18.155 8.1736L17.7204 11.0698C17.2489 12.3624 16.4205 13.4949 15.3315 14.3358C14.2424 15.1767 12.9373 15.6916 11.5675 15.8208H9.71581C9.6025 15.8205 9.49026 15.8426 9.38553 15.8859C9.2808 15.9291 9.18563 15.9926 9.10548 16.0727C9.02534 16.1528 8.9618 16.2479 8.9185 16.3526C8.87521 16.4573 8.85302 16.5695 8.8532 16.6828V17.1377C8.85298 17.251 8.87515 17.3632 8.91843 17.468C8.9617 17.5727 9.02524 17.6679 9.10539 17.748C9.18553 17.8281 9.28071 17.8916 9.38547 17.9349C9.49022 17.9781 9.60248 18.0002 9.71581 18H12.0505C12.1637 18.0002 12.2758 17.978 12.3804 17.9347C12.485 17.8914 12.58 17.8279 12.66 17.7478C12.74 17.6677 12.8033 17.5726 12.8464 17.4679C12.8895 17.3633 12.9115 17.2511 12.9112 17.1379V16.8998C15.0088 16.3862 16.8362 15.1018 18.0299 13.3022L18.7778 13.5006C19.3865 13.6585 20.0137 13.4573 20.5624 12.9272C21.1098 12.3969 21.5471 11.5433 21.7042 10.5075C21.8629 9.46833 21.7086 8.46342 21.3577 7.7007C21.0055 6.93798 20.4809 6.45358 19.8753 6.2798C19.6216 6.20673 19.3463 6.17991 19.1101 6.17307C18.6017 4.42297 17.5481 2.88081 16.1024 1.77109C14.6814 0.6802 12.9541 0.0624548 11.1635 0.00482076Z" fill="#C6D0FF" fillOpacity="0.5"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M13.8966 7.4542C14.1932 7.45456 14.4775 7.57256 14.6872 7.7823C14.8969 7.99203 15.0148 8.27639 15.0151 8.57297C15.0146 8.86952 14.8966 9.15379 14.6869 9.36349C14.4772 9.57319 14.1929 9.69122 13.8963 9.69173C13.5995 9.6918 13.3147 9.57401 13.1046 9.36423C12.8945 9.15445 12.7763 8.86985 12.7759 8.57297C12.776 8.42592 12.8051 8.28032 12.8614 8.1445C12.9177 8.00867 13.0003 7.88528 13.1043 7.78136C13.2084 7.67745 13.3319 7.59505 13.4678 7.53886C13.6037 7.48268 13.7493 7.45382 13.8963 7.45393L13.8966 7.4542ZM10.8835 7.4542C11.1047 7.45431 11.321 7.52001 11.5049 7.64299C11.6888 7.76598 11.8321 7.94073 11.9167 8.14515C12.0013 8.34957 12.0234 8.57448 11.9802 8.79146C11.937 9.00843 11.8304 9.20773 11.674 9.36415C11.5175 9.52056 11.3182 9.62708 11.1012 9.67024C10.8842 9.71339 10.6593 9.69124 10.4549 9.60659C10.2505 9.52194 10.0758 9.37859 9.95284 9.19466C9.8299 9.01073 9.76426 8.79447 9.7642 8.57324C9.76406 8.42621 9.79291 8.28059 9.84911 8.14473C9.90531 8.00886 9.98775 7.88541 10.0917 7.78145C10.1957 7.67748 10.3191 7.59504 10.455 7.53884C10.5909 7.48264 10.7365 7.45406 10.8835 7.4542ZM7.87123 7.4542C8.02023 7.45091 8.16838 7.47741 8.307 7.53215C8.44562 7.58689 8.57191 7.66877 8.67845 7.77298C8.785 7.8772 8.86965 8.00164 8.92744 8.13902C8.98524 8.27639 9.01501 8.42393 9.01501 8.57297C9.01501 8.722 8.98524 8.86954 8.92744 9.00691C8.86965 9.14429 8.785 9.26873 8.67845 9.37295C8.57191 9.47716 8.44562 9.55904 8.307 9.61378C8.16838 9.66852 8.02023 9.69502 7.87123 9.69173C7.57751 9.68713 7.29737 9.56723 7.09128 9.3579C6.8852 9.14856 6.76969 8.86658 6.76969 8.57283C6.76969 8.27907 6.8852 7.9971 7.09128 7.78776C7.29737 7.57843 7.57751 7.4588 7.87123 7.4542ZM10.8835 2.64746C7.60221 2.64746 4.95801 5.20463 4.95801 8.57269C4.95801 10.1904 5.56966 11.62 6.56609 12.669L6.21251 14.2541C6.09593 14.7757 6.45772 15.1265 6.92679 14.8655L8.47439 14.002C9.2348 14.3313 10.0549 14.5003 10.8835 14.4985C14.1659 14.4985 16.8085 11.9429 16.8085 8.57351C16.8085 5.20518 14.1659 2.64801 10.8835 2.64801V2.64746Z" fill="#C6D0FF" fillOpacity="0.5"/>
    </svg>
);

const MailGlyph = () => (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M1.8 14C1.305 14 0.88125 13.8286 0.52875 13.4859C0.17625 13.1432 0 12.7312 0 12.25V1.75C0 1.26875 0.17625 0.856771 0.52875 0.514062C0.88125 0.171354 1.305 0 1.8 0H16.2C16.695 0 17.1188 0.171354 17.4713 0.514062C17.8238 0.856771 18 1.26875 18 1.75V12.25C18 12.7312 17.8238 13.1432 17.4713 13.4859C17.1188 13.8286 16.695 14 16.2 14H1.8ZM9 7.72187C9.075 7.72187 9.15375 7.71094 9.23625 7.68906C9.31875 7.66719 9.3975 7.63438 9.4725 7.59062L15.84 3.71875C15.96 3.64583 16.05 3.55469 16.11 3.44531C16.17 3.33594 16.2 3.21563 16.2 3.08437C16.2 2.79271 16.0725 2.57396 15.8175 2.42812C15.5625 2.28229 15.3 2.28958 15.03 2.45L9 6.125L2.97 2.45C2.7 2.28958 2.4375 2.28594 2.1825 2.43906C1.9275 2.59219 1.8 2.80729 1.8 3.08437C1.8 3.23021 1.83 3.35781 1.89 3.46719C1.95 3.57656 2.04 3.66042 2.16 3.71875L8.5275 7.59062C8.6025 7.63438 8.68125 7.66719 8.76375 7.68906C8.84625 7.71094 8.925 7.72187 9 7.72187Z"
            fill="#C6D0FF"
            fillOpacity="0.5"
        />
    </svg>
);

const ForgotPasswordDialog: FC<IDialogProps> = (props) => {
    const {
        control,
        formState: { isValid },
        handleSubmit,
        getValues,
    } = useForm<IForgotPasswordForm>();
    const { close, open } = useDialog();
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
                    title: "Email sent successfully",
                    description: "Please check your email",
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
                <div className="flex flex-col md:gap-[72px] max-md:gap-[72px]">
                    <div className="flex flex-col md:gap-2 max-md:gap-2">
                        <TextInput
                            name="email"
                            control={control}
                            placeholder="E-mail"
                            label=""
                            type="email"
                            startContent={
                                <span className="flex items-center justify-center w-[18px] h-[14px] flex-shrink-0 mr-[6px]">
                                    <MailGlyph />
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
