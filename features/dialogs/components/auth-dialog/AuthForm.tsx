import { FC, useState } from "react";
import { Control, Controller, useWatch } from "react-hook-form";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import PasswordInput from "@/components/ui/password-input/PasswordInput";
import { Checkbox } from "@heroui/checkbox";
import TextInput from "@/components/ui/inputs/TextInput";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import { AuthActionType } from "@/features/dialogs/types/auth-dialog/auth-action";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { useTranslations } from "next-intl";
import MailIcon from "@/components/ui/icons/MailIcon";
import LockIcon from "@/components/ui/icons/LockIcon";
import PasswordEyeIcon from "@/components/ui/icons/PasswordEyeIcon";
import PasswordEyeOffIcon from "@/components/ui/icons/PasswordEyeOffIcon";

interface Props {
    control: Control<IAuthForm>;
    selectedTab: AuthActionType;
    isLoading: boolean;
    isFormValid: boolean;
    buttonText: string;
    errorMessage?: string;
    onForgotPassword?: () => void;
    onSwitchToSignUp?: () => void;
    onSmsLogin?: () => void;
}


const AuthForm: FC<Props> = ({
    control, selectedTab, isLoading, isFormValid,
    buttonText, errorMessage, onForgotPassword, onSwitchToSignUp, onSmsLogin,
}) => {
    const tAuth = useTranslations('auth');
    const isSignUp = selectedTab === "sign-up";
    const [showPassword, setShowPassword] = useState(false);
    const emailValue = useWatch({ control, name: "email" });
    const hasUsername = !isSignUp && !!emailValue && emailValue.length > 0;

    if (isSignUp) {
        return (
            <div className="flex flex-col gap-4">
                {errorMessage && (
                    <div className="bg-error/10 border border-error/30 rounded-xl p-3 font-montserrat text-[14px] text-error">
                        {errorMessage}
                    </div>
                )}

                <div className="flex flex-col gap-1">
                    <TextInput
                        placeholder="E-mail"
                        control={control}
                        name="email"
                        label=""
                    />
                    <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
                        We&apos;ll send a verification code to this email.
                    </span>
                </div>

                <div className="flex flex-col gap-1">
                    <PasswordInput<IAuthForm>
                        placeholder="Password"
                        control={control}
                        name="password"
                        label=""
                    />
                    <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
                        Use 8+ characters. Add a mix of letters, numbers, or symbols for strength.
                    </span>
                </div>

                <Controller
                    name="termsAccepted"
                    control={control}
                    render={({ field: { value, onChange, onBlur }, fieldState }) => (
                        <Checkbox
                            isSelected={value}
                            onValueChange={onChange}
                            onBlur={onBlur}
                            isInvalid={fieldState.invalid}
                            classNames={{
                                base: "!p-0 w-full !m-0 !items-center",
                                wrapper: [
                                    "rounded-[4px] bg-card-mid",
                                    "before:border-1 before:border-secondary-stroke before:rounded-[4px]",
                                    "after:rounded-[4px] after:bg-primary",
                                    "w-[16px] h-[16px]",
                                    "group-data-[hover=true]:before:bg-card-light",
                                    "!text-white",
                                ],
                                icon: "",
                            }}
                        >
                            <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
                                I&apos;m at least 18 and agree to the{' '}
                                <a
                                    href="/docs/terms-and-conditions"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary underline hover:no-underline z-30 !pointer-events-auto"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Terms and Conditions
                                </a>.
                            </span>
                        </Checkbox>
                    )}
                />

                <div className="flex justify-center">
                    <Button
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Medium}
                        type="submit"
                        isLoading={isLoading}
                        isDisabled={!isFormValid}
                        className="w-full md:w-auto md:min-w-[130px]"
                    >
                        {buttonText}
                    </Button>
                </div>
            </div>
        );
    }

    const compactInputWrapper =
        "!h-[48px] !min-h-[48px] !py-2 md:!px-4 max-md:!px-3 !gap-0 !rounded-[12px] border-secondary-stroke";
    const compactInputClasses = {
        inputWrapper: compactInputWrapper,
        input: "!h-auto !py-0",
    };

    return (
        <div className="flex flex-col md:gap-[72px] max-md:gap-8">
            <div className="flex flex-col md:gap-7 max-md:gap-6">
                {errorMessage && (
                    <div className="bg-error/10 border border-error/30 rounded-xl p-3 font-montserrat text-[14px] text-error">
                        {errorMessage}
                    </div>
                )}

                <TextInput
                    name="email"
                    control={control}
                    type="email"
                    placeholder="E-mail"
                    label=""
                    startContent={
                        <span className="flex items-center justify-center w-[18px] h-[14px] flex-shrink-0 mr-[6px]">
                            <MailIcon />
                        </span>
                    }
                    endContent={
                        hasUsername ? (
                            <button
                                type="button"
                                onClick={onSmsLogin}
                                className="flex items-center justify-center bg-card-light rounded-[20px] py-[6px] px-3 font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-white cursor-pointer flex-shrink-0 hover:bg-card-light/80 transition-colors"
                            >
                                SMS Log in
                            </button>
                        ) : undefined
                    }
                    classNames={{
                        ...compactInputClasses,
                        inputWrapper: `${compactInputWrapper}${hasUsername ? " !pr-[9px]" : ""}`,
                    }}
                />

                <div className="flex flex-col gap-3">
                    <TextInput
                        name="password"
                        control={control}
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        label=""
                        startContent={
                            <span className="flex items-center justify-center w-[12px] h-[14px] flex-shrink-0 mr-[6px]">
                                <LockIcon />
                            </span>
                        }
                        endContent={
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="flex items-center justify-center flex-shrink-0 cursor-pointer bg-transparent p-0 border-0"
                            >
                                {showPassword ? <PasswordEyeOffIcon /> : <PasswordEyeIcon />}
                            </button>
                        }
                        classNames={compactInputClasses}
                    />

                    <div className="flex items-center justify-between px-1">
                        <Controller
                            name="rememberMe"
                            control={control}
                            render={({ field: { value, onChange, onBlur } }) => (
                                <Checkbox
                                    isSelected={!!value}
                                    onValueChange={onChange}
                                    onBlur={onBlur}
                                    classNames={{
                                        base: "!p-0 !m-0 !items-center !gap-0",
                                        wrapper: [
                                            "rounded-[4px] bg-transparent",
                                            "before:border-[1.5px] before:border-secondary-divider before:rounded-[4px]",
                                            "after:rounded-[4px] after:bg-primary",
                                            "w-[16px] h-[16px]",
                                            "!text-white",
                                            "!me-0 !mr-0",
                                        ],
                                        label: "font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-secondary !ml-2",
                                    }}
                                >
                                    {tAuth('rememberMe')}
                                </Checkbox>
                            )}
                        />

                        {onForgotPassword && (
                            <button
                                type="button"
                                onClick={onForgotPassword}
                                className="font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-secondary cursor-pointer hover:text-white transition-colors"
                            >
                                {tAuth('forgotPassword')}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:gap-[18px] max-md:gap-4">
                <div className="flex md:justify-center max-md:self-stretch">
                    <Button
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Medium}
                        type="submit"
                        isLoading={isLoading}
                        isDisabled={!isFormValid}
                        className="!h-auto !min-h-0 !py-3 !px-12 !text-[14px] !leading-[21px] [text-shadow:0_1px_4px_rgba(0,0,0,0.25)] max-md:!w-full"
                    >
                        {buttonText}
                    </Button>
                </div>

                {onSwitchToSignUp && (
                    <p className="text-center font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-secondary">
                        Don&apos;t have an account?{' '}
                        <button
                            type="button"
                            onClick={onSwitchToSignUp}
                            className="text-primary cursor-pointer"
                        >
                            Sign Up
                        </button>
                    </p>
                )}
            </div>
        </div>
    );
};

export default AuthForm;
