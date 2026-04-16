import { useState } from "react";
import TextInput from "@/components/ui/inputs/TextInput";
import EyeIcon from "@/components/ui/icons/EyeIcon";
import { Control, FieldValues, Path } from "react-hook-form";
import EyeOffIcon from "@/components/ui/icons/EyeOffIcon";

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
            <TextInput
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