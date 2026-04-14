import { useState } from "react";
import Input from "@/shared/components/Input/Input";
import EyeIcon from "@/shared/components/Icons/EyeIcon";
import { Control, FieldValues, Path } from "react-hook-form";
import EyeOffIcon from "@/shared/components/Icons/EyeOffIcon";

interface Props<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    placeholder: string;
    label: string;
}

const PasswordInput = <T extends FieldValues>(props: Props<T>) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div>
            <Input
                type={showPassword ? "text" : "password"}
                placeholder={props.placeholder}
                control={props.control}
                name={props.name}
                label={props.label}
                endContent={<button className="z-20" type="button" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeIcon /> : <EyeOffIcon />}
                </button>}
            />
        </div>
    )
}

export default PasswordInput;