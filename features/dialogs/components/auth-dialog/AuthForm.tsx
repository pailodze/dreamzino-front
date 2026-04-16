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

const MailGlyph = () => (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M1.8 14C1.305 14 0.88125 13.8286 0.52875 13.4859C0.17625 13.1432 0 12.7312 0 12.25V1.75C0 1.26875 0.17625 0.856771 0.52875 0.514062C0.88125 0.171354 1.305 0 1.8 0H16.2C16.695 0 17.1188 0.171354 17.4713 0.514062C17.8238 0.856771 18 1.26875 18 1.75V12.25C18 12.7312 17.8238 13.1432 17.4713 13.4859C17.1188 13.8286 16.695 14 16.2 14H1.8ZM9 7.72187C9.075 7.72187 9.15375 7.71094 9.23625 7.68906C9.31875 7.66719 9.3975 7.63438 9.4725 7.59062L15.84 3.71875C15.96 3.64583 16.05 3.55469 16.11 3.44531C16.17 3.33594 16.2 3.21563 16.2 3.08437C16.2 2.79271 16.0725 2.57396 15.8175 2.42812C15.5625 2.28229 15.3 2.28958 15.03 2.45L9 6.125L2.97 2.45C2.7 2.28958 2.4375 2.28594 2.1825 2.43906C1.9275 2.59219 1.8 2.80729 1.8 3.08437C1.8 3.23021 1.83 3.35781 1.89 3.46719C1.95 3.57656 2.04 3.66042 2.16 3.71875L8.5275 7.59062C8.6025 7.63438 8.68125 7.66719 8.76375 7.68906C8.84625 7.71094 8.925 7.72187 9 7.72187Z"
            fill="#C6D0FF"
            fillOpacity="0.5"
        />
    </svg>
);

const LockGlyph = () => (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2.5 4.2V3.5a3.5 3.5 0 1 1 7 0v.7h.6a1.4 1.4 0 0 1 1.4 1.4v7a1.4 1.4 0 0 1-1.4 1.4H1.9A1.4 1.4 0 0 1 .5 12.6v-7a1.4 1.4 0 0 1 1.4-1.4h.6ZM4 3.5a2 2 0 1 1 4 0v.7H4v-.7Zm2 3.9a1.4 1.4 0 0 0-.7 2.61V11.2a.7.7 0 0 0 1.4 0v-1.19A1.4 1.4 0 0 0 6 7.4Z"
            fill="rgba(198,208,255,0.5)"
        />
    </svg>
);

const EyeGlyph = () => (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M8.5 9.6C9.49068 9.6 10.3328 9.25 11.0262 8.55C11.7197 7.85 12.0664 7 12.0664 6C12.0664 5 11.7197 4.15 11.0262 3.45C10.3328 2.75 9.49068 2.4 8.5 2.4C7.50932 2.4 6.66725 2.75 5.97378 3.45C5.2803 4.15 4.93357 5 4.93357 6C4.93357 7 5.2803 7.85 5.97378 8.55C6.66725 9.25 7.50932 9.6 8.5 9.6ZM8.5 8.16C7.90559 8.16 7.40035 7.95 6.98427 7.53C6.56818 7.11 6.36014 6.6 6.36014 6C6.36014 5.4 6.56818 4.89 6.98427 4.47C7.40035 4.05 7.90559 3.84 8.5 3.84C9.09441 3.84 9.59965 4.05 10.0157 4.47C10.4318 4.89 10.6399 5.4 10.6399 6C10.6399 6.6 10.4318 7.11 10.0157 7.53C9.59965 7.95 9.09441 8.16 8.5 8.16ZM8.5 12C6.72999 12 5.11519 11.52 3.65559 10.56C2.196 9.6 1.04351 8.33333 0.198135 6.76C0.13209 6.64 0.0825563 6.51667 0.0495338 6.39C0.0165113 6.26333 0 6.13333 0 6C0 5.86667 0.0165113 5.73667 0.0495338 5.61C0.0825563 5.48333 0.13209 5.36 0.198135 5.24C1.04351 3.66667 2.196 2.4 3.65559 1.44C5.11519 0.48 6.72999 0 8.5 0C10.27 0 11.8848 0.48 13.3444 1.44C14.804 2.4 15.9565 3.66667 16.8019 5.24C16.8679 5.36 16.9174 5.48333 16.9505 5.61C16.9835 5.73667 17 5.86667 17 6C17 6.13333 16.9835 6.26333 16.9505 6.39C16.9174 6.51667 16.8679 6.64 16.8019 6.76C15.9565 8.33333 14.804 9.6 13.3444 10.56C11.8848 11.52 10.27 12 8.5 12ZM8.5 10.4C9.99262 10.4 11.3631 10.0033 12.6113 9.21C13.8596 8.41667 14.8139 7.34667 15.4744 6C14.8139 4.65333 13.8596 3.58333 12.6113 2.79C11.3631 1.99667 9.99262 1.6 8.5 1.6C7.00738 1.6 5.63695 1.99667 4.38869 2.79C3.14044 3.58333 2.18609 4.65333 1.52564 6C2.18609 7.34667 3.14044 8.41667 4.38869 9.21C5.63695 10.0033 7.00738 10.4 8.5 10.4Z"
            fill="#C6D0FF"
            fillOpacity="0.5"
        />
    </svg>
);

const EyeOffGlyph = () => (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M10.3387 3.76781C10.6976 4.12489 10.9606 4.53122 11.1276 4.98681C11.2947 5.44239 11.3534 5.91029 11.3039 6.3905C11.3039 6.5752 11.2359 6.73219 11.0998 6.86148C10.9637 6.99077 10.8028 7.05541 10.6172 7.05541C10.4316 7.05541 10.2738 6.99077 10.1439 6.86148C10.0139 6.73219 9.94896 6.5752 9.94896 6.3905C10.0108 6.07036 9.99227 5.76253 9.89327 5.46702C9.79428 5.1715 9.6396 4.91909 9.42923 4.70976C9.21887 4.50044 8.9652 4.34037 8.66821 4.22955C8.37123 4.11873 8.05568 4.09411 7.72158 4.15567C7.53596 4.15567 7.37819 4.08795 7.24826 3.95251C7.11833 3.81706 7.05336 3.65699 7.05336 3.4723C7.05336 3.2876 7.11833 3.13061 7.24826 3.00132C7.37819 2.87203 7.53596 2.80739 7.72158 2.80739C8.1918 2.75814 8.65584 2.81662 9.11369 2.98285C9.57154 3.14908 9.97989 3.41073 10.3387 3.76781ZM7.98144 2.05013C7.74633 2.05013 7.5174 2.05937 7.29466 2.07784C7.07193 2.09631 6.84919 2.13017 6.62645 2.17942C6.41609 2.21636 6.22738 2.18558 6.06032 2.08707C5.89327 1.98857 5.77881 1.84081 5.71694 1.6438C5.65507 1.44679 5.67672 1.25594 5.7819 1.07124C5.88708 0.886544 6.03867 0.775726 6.23666 0.738786C6.52127 0.677221 6.80897 0.634125 7.09977 0.609499C7.39056 0.584872 7.68445 0.572559 7.98144 0.572559C9.67672 0.572559 11.2266 1.01583 12.6311 1.90237C14.0356 2.78892 15.109 3.98329 15.8515 5.48549C15.901 5.58399 15.9381 5.68558 15.9629 5.79024C15.9876 5.8949 16 6.00264 16 6.11346C16 6.22427 15.9907 6.33201 15.9722 6.43668C15.9536 6.54134 15.9196 6.64292 15.8701 6.74143C15.6473 7.23395 15.372 7.69569 15.0441 8.12665C14.7162 8.55761 14.3542 8.95163 13.9582 9.30871C13.8097 9.44415 13.6365 9.49956 13.4385 9.47493C13.2405 9.45031 13.0797 9.3518 12.9559 9.17942C12.8322 9.00704 12.7796 8.81926 12.7981 8.6161C12.8167 8.41293 12.9002 8.24362 13.0487 8.10818C13.3457 7.82498 13.6179 7.51715 13.8654 7.1847C14.1129 6.85224 14.3295 6.49516 14.5151 6.11346C13.8964 4.86983 13.0023 3.88171 11.8329 3.14908C10.6636 2.41645 9.37974 2.05013 7.98144 2.05013ZM7.98144 11.6544C6.32328 11.6544 4.80742 11.208 3.43387 10.3153C2.06032 9.4226 0.977572 8.24978 0.185615 6.79683C0.123743 6.69833 0.0773395 6.59059 0.0464037 6.47362C0.0154679 6.35664 0 6.23659 0 6.11346C0 5.99033 0.0123743 5.87335 0.037123 5.76253C0.0618716 5.65172 0.105182 5.5409 0.167053 5.43008C0.41454 4.93756 0.702243 4.46658 1.03016 4.01715C1.35808 3.56772 1.73241 3.15831 2.15313 2.78892L0.612529 1.23747C0.476411 1.08971 0.411446 0.914248 0.417633 0.711082C0.423821 0.507916 0.494973 0.33861 0.63109 0.203166C0.767208 0.0677221 0.940449 0 1.15081 0C1.36118 0 1.53442 0.0677221 1.67053 0.203166L14.2923 12.7625C14.4285 12.898 14.4996 13.0673 14.5058 13.2704C14.512 13.4736 14.4408 13.6491 14.2923 13.7968C14.1562 13.9323 13.983 14 13.7726 14C13.5623 14 13.389 13.9323 13.2529 13.7968L10.6543 11.248C10.2212 11.3835 9.7819 11.485 9.33643 11.5528C8.89095 11.6205 8.43929 11.6544 7.98144 11.6544ZM3.19258 3.82322C2.83372 4.14336 2.5058 4.49428 2.20882 4.87599C1.91183 5.2577 1.65816 5.67018 1.4478 6.11346C2.06651 7.35708 2.96056 8.34521 4.12993 9.07784C5.2993 9.81047 6.58314 10.1768 7.98144 10.1768C8.22892 10.1768 8.47022 10.1614 8.70534 10.1306C8.94045 10.0998 9.18175 10.066 9.42923 10.029L8.76102 9.32718C8.6249 9.36412 8.49497 9.39182 8.37123 9.41029C8.24749 9.42876 8.11756 9.438 7.98144 9.438C7.05336 9.438 6.2645 9.11478 5.61485 8.46834C4.9652 7.8219 4.64037 7.03694 4.64037 6.11346C4.64037 5.97801 4.64965 5.84872 4.66821 5.72559C4.68677 5.60246 4.71462 5.47318 4.75174 5.33773L3.19258 3.82322Z"
            fill="#C6D0FF"
            fillOpacity="0.5"
        />
    </svg>
);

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
                            <MailGlyph />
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
                                <LockGlyph />
                            </span>
                        }
                        endContent={
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="flex items-center justify-center flex-shrink-0 cursor-pointer bg-transparent p-0 border-0"
                            >
                                {showPassword ? <EyeOffGlyph /> : <EyeGlyph />}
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
