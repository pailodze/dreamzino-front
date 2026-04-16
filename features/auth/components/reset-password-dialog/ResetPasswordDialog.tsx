import { FC, useState } from "react";
import { IDialogProps } from "@/types/dialog-props";
import { useForm, Controller } from "react-hook-form";
import { userService } from "@/features/profile/services/user";
import { addToast } from "@heroui/toast";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import Dialog from "@/features/dialogs/components/Dialog";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import LockIcon from "@/components/ui/icons/LockIcon";
import PasswordEyeIcon from "@/components/ui/icons/PasswordEyeIcon";
import PasswordEyeOffIcon from "@/components/ui/icons/PasswordEyeOffIcon";

interface Props extends IDialogProps {
    userId?: string;
    token: string;
}

interface IResetPasswordForm {
    password: string;
    passwordConfirmation: string;
}

const ResetPasswordDialog: FC<Props> = (props) => {
    const { control, handleSubmit, watch, formState: { isValid } } = useForm<IResetPasswordForm>({
        mode: "onChange",
        defaultValues: { password: "", passwordConfirmation: "" },
    });
    const { close } = useDialog();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const passwordValue = watch("password");
    const confirmValue = watch("passwordConfirmation");
    const passwordsMatch = !!passwordValue && passwordValue === confirmValue;
    const canSubmit = isValid && passwordsMatch && passwordValue.length >= 8;

    const onSubmit = async (values: IResetPasswordForm) => {
        if (!canSubmit) return;
        setIsLoading(true);
        try {
            const res = await userService.resetPassword({
                password: values.password,
                passwordConfirmation: values.passwordConfirmation,
                verificationCode: props.token,
                ...(props.userId ? { userId: props.userId } : {}),
            });
            if (res.ok) {
                addToast({
                    title: "Password updated",
                    description: "You can now sign in with your new password.",
                    color: "success",
                });
                close(props.id);
            } else {
                Object.entries(res.errors).map(([, value]) => {
                    addToast({ title: value[0], color: "danger" });
                });
            }
        } catch {
            addToast({ title: "Something went wrong. Please try again.", color: "danger" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title="Create New Password"
            className="max-w-[584px] md:!rounded-[26px] max-md:!m-0 max-md:!w-full max-md:!max-w-full max-md:!rounded-b-none max-md:!rounded-t-[32px]"
            classNames={{ wrapper: "max-md:!items-end" }}
            bodyClassName="md:!gap-12 max-md:!gap-[72px] max-md:!px-3 max-md:!pt-4 max-md:!pb-12"
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col md:gap-12 max-md:gap-[72px]">
                    <div className="flex flex-col md:gap-8 max-md:gap-6">
                        <div className="flex flex-col md:gap-3 max-md:gap-2">
                            <Controller
                                control={control}
                                name="password"
                                rules={{ required: true, minLength: 8 }}
                                render={({ field }) => (
                                    <div className="flex items-center justify-between md:bg-card-mid max-md:bg-card max-md:border max-md:border-secondary-stroke rounded-[12px] md:p-4 max-md:py-2 max-md:px-3 gap-3">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <span className="flex items-center justify-center w-[12.8px] h-[16px] flex-shrink-0">
                                                <LockIcon width="13" height="16" />
                                            </span>
                                            <input
                                                {...field}
                                                type={showPassword ? "text" : "password"}
                                                placeholder="New Password"
                                                className="flex-1 min-w-0 bg-transparent outline-none border-0 font-alexandria font-medium md:text-[16px] max-md:text-[14px] leading-[1.5em] text-white placeholder:text-secondary placeholder:font-montserrat placeholder:font-semibold placeholder:text-[14px]"
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            className="flex items-center justify-center flex-shrink-0 cursor-pointer bg-transparent p-0 border-0"
                                        >
                                            {showPassword ? <PasswordEyeOffIcon /> : <PasswordEyeIcon />}
                                        </button>
                                    </div>
                                )}
                            />
                            <p className="font-montserrat font-semibold md:text-[14px] md:leading-[21px] max-md:text-[10px] max-md:leading-[1.6em] text-secondary">
                                Use 8+ characters. Add a mix of letters, numbers, or symbols for strength.
                            </p>
                        </div>

                        <Controller
                            control={control}
                            name="passwordConfirmation"
                            rules={{ required: true, validate: (v) => v === passwordValue }}
                            render={({ field }) => (
                                <div className="flex items-center justify-between md:bg-card-mid max-md:bg-card max-md:border max-md:border-secondary-stroke rounded-[12px] md:p-4 max-md:py-2 max-md:px-3 gap-3">
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <span className="flex items-center justify-center w-[12.8px] h-[16px] flex-shrink-0">
                                            <LockIcon width="13" height="16" />
                                        </span>
                                        <input
                                            {...field}
                                            type={showConfirm ? "text" : "password"}
                                            placeholder="Confirm Password"
                                            className="flex-1 min-w-0 bg-transparent outline-none border-0 font-alexandria font-medium md:text-[16px] max-md:text-[14px] leading-[1.5em] text-white placeholder:text-secondary placeholder:font-montserrat placeholder:font-semibold placeholder:text-[14px]"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((v) => !v)}
                                        aria-label={showConfirm ? "Hide password" : "Show password"}
                                        className="flex items-center justify-center flex-shrink-0 cursor-pointer bg-transparent p-0 border-0"
                                    >
                                        {showConfirm ? <PasswordEyeOffIcon /> : <PasswordEyeIcon />}
                                    </button>
                                </div>
                            )}
                        />
                    </div>

                    <div className="flex md:justify-center max-md:self-stretch">
                        <Button
                            variant={ButtonVariantEnum.Secondary}
                            size={ButtonSizeEnum.Medium}
                            type="submit"
                            isLoading={isLoading}
                            isDisabled={!canSubmit}
                            className="!h-auto !min-h-0 !py-3 !px-12 !text-[14px] !leading-[21px] [text-shadow:0_1px_4px_rgba(0,0,0,0.25)] max-md:!w-full"
                        >
                            Change Password
                        </Button>
                    </div>
                </div>
            </form>
        </Dialog>
    );
};

export default ResetPasswordDialog;
