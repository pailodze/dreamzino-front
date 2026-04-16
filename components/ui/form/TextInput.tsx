import { Input as HeroUIInput } from "@heroui/input";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { ReactNode } from "react";

export interface TextInputProps<T extends FieldValues> {
    name?: string;
    control?: Control<T>;
    label?: string;
    placeholder?: string;
    type?: string;
    icon?: ReactNode;
    image?: ReactNode;
    button?: ReactNode;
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
    id?: string;
    labelClassName?: string;
    classNames?: Record<string, string>;
    value?: string;
    onValueChange?: (value: string) => void;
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
    image,
    button,
    transform,
    startContent,
    endContent,
    labelEndContent,
    isRequired = false,
    isDisabled = false,
    errorMessage,
    className,
    labelClassName,
    inputWrapperClassName,
    inputId,
    id,
    classNames: externalClassNames,
    value,
    onValueChange,
    onFocus,
    onBlur,
}: TextInputProps<T>) => {
    const resolvedStartContent = startContent ?? (icon ? (
        <span className="text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px] mr-1.5">{icon}</span>
    ) : image);

    const renderInput = (
        field?: { value: unknown; onChange: (value: unknown) => void; name: string; onBlur: () => void },
        error?: { message?: string },
    ) => {
        const handleValueChange = (raw: string) => {
            const transformed = transform ? transform(raw) : raw;
            onValueChange?.(transformed);
            field?.onChange(transformed);
        };
        return (
            <div className={`w-full ${className || ''}`}>
                {label && (
                    <div className="flex items-center justify-between mb-2">
                        <label htmlFor={id ?? inputId ?? field?.name} className={labelClassName ?? "text-white font-semibold text-[14px] leading-[20px]"}>
                            {label}
                            {isRequired && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        {labelEndContent && labelEndContent}
                    </div>
                )}
                <HeroUIInput
                    id={id ?? inputId ?? field?.name}
                    name={field?.name ?? name}
                    value={value ?? ((field?.value as string | undefined) ?? "")}
                    onValueChange={handleValueChange}
                    type={type}
                    placeholder={placeholder}
                    startContent={resolvedStartContent}
                    endContent={endContent ?? button}
                    isDisabled={isDisabled}
                    isInvalid={!!error}
                    onFocus={onFocus}
                    onBlur={() => {
                        field?.onBlur();
                        onBlur?.();
                    }}
                    classNames={{
                        base: `w-full ${externalClassNames?.base ?? ""}`,
                        inputWrapper: `!bg-[#151822] group-data-[hover=true]:!bg-[#151822] border-1 rounded-xl min-h-[48px] py-3 px-4 gap-3 ${error
                            ? 'border-error data-[hover=true]:border-error'
                            : 'border-[rgba(198,208,255,0.1)] group-data-[focus=true]:border-primary/60'
                        } ${inputWrapperClassName || ''} ${externalClassNames?.inputWrapper ?? ""} !outline-none !ring-0 !ring-offset-0 shadow-none`,
                        input: `font-montserrat text-white placeholder:text-text-secondary placeholder:font-montserrat placeholder:text-[14px] placeholder:font-semibold font-semibold text-[14px] !outline-none !ring-0 ${externalClassNames?.input ?? ""}`,
                        ...(externalClassNames?.innerWrapper ? { innerWrapper: externalClassNames.innerWrapper } : {}),
                    }}
                />
                {error && (
                    <span className="text-red-500 text-[12px] mt-1 block">
                        {error.message || errorMessage}
                    </span>
                )}
            </div>
        );
    };

    if (control && name) {
        return (
            <Controller
                name={name as Path<T>}
                control={control}
                render={({ field, fieldState: { error } }) => renderInput(field, error)}
            />
        );
    }
    return renderInput();
};

export default TextInput;
