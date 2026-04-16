import { Input as HeroUIInput } from "@heroui/input";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { ReactNode } from "react";

export interface TextInputProps<T extends FieldValues> {
    name: string;
    control: Control<T>;
    label?: string;
    placeholder?: string;
    type?: string;
    icon?: ReactNode;
    transform?: (raw: string) => string;
    startContent?: ReactNode;
    endContent?: ReactNode;
    labelEndContent?: ReactNode;
    isRequired?: boolean;
    isDisabled?: boolean;
    errorMessage?: string;
    size?: "md" | "lg" | 'sm';
    className?: string;
    inputWrapperClassName?: string;
    inputId?: string;
    labelClassName?: string;
    onFocus?: () => void;
    onBlur?: () => void;
}

const TextInput = <T extends FieldValues,>({
    name,
    control,
    label,
    placeholder,
    type = "text",
    icon,
    transform,
    startContent,
    endContent,
    labelEndContent,
    isRequired = false,
    isDisabled = false,
    errorMessage,
    size = "lg",
    className,
    labelClassName,
    inputWrapperClassName,
    inputId,
    onFocus,
    onBlur,
}: TextInputProps<T>) => {
    const sizeClasses = {
        md: {
            inputWrapper: "rounded-[8px] min-h-[44px]  py-3.5 px-4",
        },
        lg: {
            inputWrapper: "rounded-[8px] min-h-[44px]  py-3.5 px-4",
        },
        sm: {
            inputWrapper: "rounded-[8px] min-h-[44px]  py-3.5 px-4",
        }
    };
    return (
        <Controller
            name={name as Path<T>}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <div className={`w-full ${className || ''}`}>
                    {label && (
                        <div className="flex items-center justify-between mb-2">
                            <label htmlFor={inputId ?? field.name} className={labelClassName ?? "text-white font-semibold text-[14px] leading-[20px]"}>
                                {label}
                                {isRequired && <span className="text-red-500 ml-1">*</span>}
                            </label>
                            {labelEndContent && labelEndContent}
                        </div>
                    )}
                    <HeroUIInput
                        id={inputId ?? field.name}
                        {...field}
                        value={(field.value as string | undefined) ?? ""}
                        onChange={(e) => {
                            const raw = e.target.value;
                            field.onChange(transform ? transform(raw) : raw);
                        }}
                        type={type}
                        placeholder={placeholder}
                        startContent={startContent ?? (icon ? (
                            <span className="text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px] mr-1.5">{icon}</span>
                        ) : undefined)}
                        endContent={endContent}
                        isDisabled={isDisabled}
                        isInvalid={!!error}
                        onFocus={onFocus}
                        onBlur={(e) => {
                            field.onBlur();
                            onBlur?.();
                        }}
                        classNames={{
                            base: "w-full",
                            inputWrapper: `!bg-[#151822] group-data-[hover=true]:!bg-[#151822] border-1 rounded-xl min-h-[48px] py-3 px-4 gap-3 ${error
                                ? 'border-error data-[hover=true]:border-error'
                                : 'border-[rgba(198,208,255,0.1)] group-data-[focus=true]:border-primary/60'
                                } ${inputWrapperClassName || ''} !outline-none !ring-0 !ring-offset-0 shadow-none`,
                            input: "font-montserrat text-white placeholder:text-text-secondary placeholder:font-montserrat placeholder:text-[14px] placeholder:font-semibold font-semibold text-[14px] !outline-none !ring-0",
                        }}
                    />
                    {error && (
                        <span className="text-red-500 text-[12px] mt-1 block">
                            {error.message || errorMessage}
                        </span>
                    )}
                </div>
            )}
        />
    );
};

export default TextInput;