import { Control, FieldValues } from "react-hook-form";

export interface ControlProps<T extends FieldValues> {
  control: Control<T>;
}
