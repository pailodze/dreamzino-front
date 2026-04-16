import { InputHTMLAttributes, ReactNode } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface Props<T extends FieldValues> extends Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type"> {
    control: Control<T>;
    name: FieldPath<T>;
    icon?: ReactNode;
    type?: "text" | "tel" | "number";
    transform?: (raw: string) => string;
    wrapperClassName?: string;
}

const IconInput = <T extends FieldValues>({
    control, name, icon, type = "text", transform, className, wrapperClassName, ...input
}: Props<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <div className={`flex flex-col gap-2 w-full ${wrapperClassName ?? ""}`}>
                <div className={`flex items-center h-12 rounded-xl bg-[#151822] border pl-4 pr-4 gap-3 transition-colors ${fieldState.error ? "border-error" : "border-secondary-stroke focus-within:border-primary/60"}`}>
                    {icon && <span className="text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px]">{icon}</span>}
                    <input
                        {...input}
                        {...field}
                        value={(field.value as string | undefined) ?? ""}
                        onChange={(e) => {
                            const val = transform ? transform(e.target.value) : e.target.value;
                            field.onChange(val);
                        }}
                        type={type}
                        className={`flex-1 min-w-0 h-full bg-transparent border-0 outline-none font-montserrat font-semibold text-[14px] leading-[1.5em] text-white placeholder:text-text-secondary ${className ?? ""}`}
                    />
                </div>
                {fieldState.error?.message && (
                    <span className="font-montserrat font-semibold text-[12.8px] text-error">
                        {fieldState.error.message}
                    </span>
                )}
            </div>
        )}
    />
);

export default IconInput;
