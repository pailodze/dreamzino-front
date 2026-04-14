import { Checkbox as HeroUICheckbox } from "@heroui/checkbox";
import { FC } from "react";

interface Props {
  isSelected: boolean;
  onValueChange: (value: boolean) => void;
}

const Checkbox: FC<Props> = (props) => {
  return (
    <HeroUICheckbox
      onValueChange={(val) => props.onValueChange(val)}
      radius={"full"}
      isSelected={props.isSelected}
      classNames={{
        base: "!p-0",
        wrapper:
          "before:!border-icon-contrast before:!border-1 after:bg-main-primary group-data-[hover=true]:before:!bg-transparent",
      }}
    />
  );
};

export default Checkbox;
