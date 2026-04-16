import { FC, useRef, useState, ClipboardEvent, KeyboardEvent, ChangeEvent } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

const LENGTH = 6;

interface Props {
    isLoading: boolean;
    errorMessage?: string;
    onSubmit: (code: string) => void | Promise<void>;
}

const SmsPasscodeForm: FC<Props> = ({ isLoading, errorMessage, onSubmit }) => {
    const [digits, setDigits] = useState<string[]>(() => Array(LENGTH).fill(""));
    const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

    const code = digits.join("");
    const isComplete = code.length === LENGTH && digits.every((d) => d !== "");

    const focus = (idx: number) => {
        const el = inputsRef.current[idx];
        if (el) {
            el.focus();
            el.select();
        }
    };

    const updateAt = (idx: number, value: string) => {
        setDigits((prev) => {
            const next = [...prev];
            next[idx] = value;
            return next;
        });
    };

    const handleChange = (idx: number) => (e: ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, "");
        if (!raw) {
            updateAt(idx, "");
            return;
        }
        if (raw.length === 1) {
            updateAt(idx, raw);
            if (idx < LENGTH - 1) focus(idx + 1);
            return;
        }
        const chars = raw.slice(0, LENGTH - idx).split("");
        setDigits((prev) => {
            const next = [...prev];
            chars.forEach((ch, i) => {
                next[idx + i] = ch;
            });
            return next;
        });
        const nextIdx = Math.min(idx + chars.length, LENGTH - 1);
        focus(nextIdx);
    };

    const handleKeyDown = (idx: number) => (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace") {
            if (digits[idx]) {
                updateAt(idx, "");
                return;
            }
            if (idx > 0) {
                updateAt(idx - 1, "");
                focus(idx - 1);
            }
        } else if (e.key === "ArrowLeft" && idx > 0) {
            e.preventDefault();
            focus(idx - 1);
        } else if (e.key === "ArrowRight" && idx < LENGTH - 1) {
            e.preventDefault();
            focus(idx + 1);
        }
    };

    const handlePaste = (idx: number) => (e: ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
        if (!pasted) return;
        e.preventDefault();
        const chars = pasted.slice(0, LENGTH - idx).split("");
        setDigits((prev) => {
            const next = [...prev];
            chars.forEach((ch, i) => {
                next[idx + i] = ch;
            });
            return next;
        });
        focus(Math.min(idx + chars.length, LENGTH - 1));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isComplete || isLoading) return;
        onSubmit(code);
    };

    return (
        <form onSubmit={submit}>
            <div className="flex flex-col md:gap-[72px] max-md:gap-[72px]">
                <div className="flex flex-col md:gap-8 max-md:gap-4">
                    <div className="flex items-center justify-center md:gap-[22px] max-md:gap-3">
                        {digits.map((digit, idx) => (
                            <input
                                key={idx}
                                ref={(el) => {
                                    inputsRef.current[idx] = el;
                                }}
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={1}
                                value={digit}
                                onChange={handleChange(idx)}
                                onKeyDown={handleKeyDown(idx)}
                                onPaste={handlePaste(idx)}
                                onFocus={(e) => e.currentTarget.select()}
                                className="md:w-12 md:h-12 max-md:w-11 max-md:h-12 rounded-[8px] md:bg-card-mid max-md:bg-card border border-secondary-stroke text-white text-center font-alexandria font-medium text-[20px] leading-none caret-primary outline-none focus:border-primary/60 transition-colors"
                            />
                        ))}
                    </div>

                    {errorMessage ? (
                        <p className="text-center font-montserrat font-semibold text-[14px] leading-[1.5em] text-error">
                            {errorMessage}
                        </p>
                    ) : (
                        <p className="text-center font-montserrat font-semibold text-[14px] leading-[1.5em] text-secondary">
                            A verification code was sent to your mobile.
                        </p>
                    )}
                </div>

                <div className="flex md:justify-center max-md:self-stretch">
                    <Button
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Medium}
                        type="submit"
                        isLoading={isLoading}
                        isDisabled={!isComplete}
                        className="!h-auto !min-h-0 !py-3 !px-12 !text-[14px] !leading-[21px] [text-shadow:0_1px_4px_rgba(0,0,0,0.25)] max-md:!w-full"
                    >
                        Log In
                    </Button>
                </div>
            </div>
        </form>
    );
};

export default SmsPasscodeForm;
