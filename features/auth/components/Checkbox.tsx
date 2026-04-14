import { Checkbox as HeroUICheckbox } from "@heroui/checkbox";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { PropsWithChildren } from "react";

interface Props<T extends FieldValues> extends PropsWithChildren {
  name: Path<T>;
  control: Control<T>;
}

const Checkbox = <T extends FieldValues>(props: Props<T>) => {
  return (
    <Controller
      render={({ field: { value, onChange, onBlur }, fieldState }) => (
        <HeroUICheckbox
          isSelected={value}
          onValueChange={onChange}
          onBlur={onBlur}
          classNames={{
            base: "!rounded-0 pt-0",
            wrapper: [
              "!bg-surface-contrast-light-20 rounded-[4px]",
              "before:border-0 after:border-0",
              "before:rounded-[4px]",
              "after:rounded-[4px]",
              "after:bg-icon-active",
              "t-0",
              "w-[18px]",
              "h-[18px]",
              "border-stroke-active",
              "group-[:not([data-selected=true])]:group-data-[hover=true]:border-1",
              "group-[:not([data-selected=true])]:group-data-[hover=true]:before:bg-surface-contrast-light-20",
              "group-[:not([data-selected=true])]:group-data-[hover=true]:after:bg-surface-contrast-light-20",
              "group-[:not([data-selected=true])]:group-data-[hover=true]:bg-surface-contrast-light-20",
            ],
          }}
          isInvalid={fieldState.invalid}
        >
          {props.children}
        </HeroUICheckbox>
      )}
      name={props.name}
      control={props.control}
    />
  );
};

export default Checkbox;
