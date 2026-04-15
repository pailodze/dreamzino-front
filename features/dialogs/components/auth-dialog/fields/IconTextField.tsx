import { FC, InputHTMLAttributes, ReactNode } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FIELD_ICON, FIELD_INPUT, fieldWrapperClass } from "./field-styles";

interface Props<T extends FieldValues> extends Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type"> {
    control: Control<T>;
    name: FieldPath<T>;
    icon?: ReactNode;
    type?: "text" | "tel" | "number";
    transform?: (raw: string) => string;
}

const IconTextField = <T extends FieldValues>({
    control, name, icon, type = "text", transform, className, ...input
}: Props<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <div className="flex flex-col gap-2 w-full">
                <div className={fieldWrapperClass(!!fieldState.error)}>
                    {icon && <span className={FIELD_ICON}>{icon}</span>}
                    <input
                        {...input}
                        {...field}
                        value={(field.value as string | undefined) ?? ""}
                        onChange={(e) => {
                            const val = transform ? transform(e.target.value) : e.target.value;
                            field.onChange(val);
                        }}
                        type={type}
                        className={`${FIELD_INPUT} ${className ?? ""}`}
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

export default IconTextField;
