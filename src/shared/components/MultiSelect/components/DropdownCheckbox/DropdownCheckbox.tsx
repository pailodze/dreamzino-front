import {FC} from "react";
import {Checkbox} from "@heroui/checkbox";

interface Props {
    isSelected: boolean;
}

const DropdownCheckbox: FC<Props> = (props) => {
    return (
        <Checkbox
            radius="sm"
            className={'pointer-events-none'}
            isSelected={props.isSelected}
            classNames={{
                base: "pl-2 pr-1",
                wrapper: `before:border-0 after:border-0 border-[1px] !border-icon-secondary  group-data-[selected=true]:after:bg-button-primary
                                group-data-[selected=true]:border-0`,
            }}
        />
    )
}
export default DropdownCheckbox;