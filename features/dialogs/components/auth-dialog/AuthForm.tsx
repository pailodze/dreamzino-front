import { FC } from "react";
import { Control, UseFormSetValue, UseFormTrigger } from "react-hook-form";
import Input from "@/components/ui/input/Input";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import PasswordInput from "@/components/ui/password-input/PasswordInput";
import { Checkbox } from "@heroui/checkbox";
import { Controller } from "react-hook-form";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import { AuthActionType } from "@/features/dialogs/types/auth-dialog/auth-action";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { useTranslations } from "next-intl";

interface Props {
    control: Control<IAuthForm>;
    setValue: UseFormSetValue<IAuthForm>;
    trigger: UseFormTrigger<IAuthForm>;
    selectedTab: AuthActionType;
    isLoading: boolean;
    isFormValid: boolean;
    buttonText: string;
    errorMessage?: string;
    onForgotPassword?: () => void;
    extendedRegistration: boolean;
    registrationStep: number;
    onContinue: () => void;
    onBack: () => void;
}

const AuthForm: FC<Props> = ({
    control, setValue, trigger, selectedTab, isLoading, isFormValid,
    buttonText, errorMessage, onForgotPassword,
    extendedRegistration, registrationStep, onContinue, onBack
}) => {
    const t = useTranslations('forms');
    const tAuth = useTranslations('auth');

    const isSignUp = selectedTab === "sign-up";

    return (
        <div className="flex flex-col gap-4">
            {errorMessage && (
                <div className="bg-error/10 border border-error/30 rounded-xl p-3 font-montserrat text-[14px] text-error">
                    {errorMessage}
                </div>
            )}

            <div className="flex flex-col gap-1">
                <Input
                    placeholder="E-mail"
                    control={control}
                    name="email"
                    label=""
                />
                {isSignUp && (
                    <span className="font-montserrat font-semibold text-[12.8px] text-secondary-text">
                        We&apos;ll send a verification code to this email.
                    </span>
                )}
            </div>

            <div className="flex flex-col gap-1">
                <PasswordInput<IAuthForm>
                    placeholder="Password"
                    control={control}
                    name="password"
                    label=""
                />
                {isSignUp && (
                    <span className="font-montserrat font-semibold text-[12.8px] text-secondary-text">
                        Use 8+ characters. Add a mix of letters, numbers, or symbols for strength.
                    </span>
                )}
                {onForgotPassword && (
                    <span
                        onClick={onForgotPassword}
                        className="cursor-pointer self-end font-montserrat font-semibold text-[12.8px] text-primary mt-1"
                    >
                        {tAuth('forgotPassword')}
                    </span>
                )}
            </div>

            {isSignUp && (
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
                                base: "!p-0 w-full !m-0 !items-start",
                                wrapper: [
                                    "rounded-[4px] bg-card-mid",
                                    "before:border-1 before:border-secondary-stroke before:rounded-[4px]",
                                    "after:rounded-[4px] after:bg-primary",
                                    "w-[16px] h-[16px]",
                                    "group-data-[hover=true]:before:bg-card-light",
                                    "!text-white",
                                    'mt-0.5'
                                ],
                                icon: "",
                            }}
                        >
                            <span className="font-montserrat font-semibold text-[12.8px] text-secondary-text">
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
            )}

            <div className="flex justify-center">
                <Button
                    variant={ButtonVariantEnum.Secondary}
                    size={ButtonSizeEnum.Medium}
                    type="submit"
                    isLoading={isLoading}
                    isDisabled={!isFormValid}
                    className="min-w-[130px]"
                >
                    {buttonText}
                </Button>
            </div>
        </div>
    );
};

export default AuthForm;
