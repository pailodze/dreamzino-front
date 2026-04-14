import { FC } from "react";
import { Tooltip as HUITooltip } from "@heroui/tooltip";
import { TooltipProps } from "@heroui/tooltip";
import { TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT } from "@/components/ui/typography/constants/typography-map";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";

const Tooltip: FC<TooltipProps> = (props) => {
  return (
    <HUITooltip
      className={props.className}
      classNames={{
        base: ["bg-surface-contrast-black", "rounded-lg"],
        content: [
          TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[
            TypographyTypeEnum.BodyThreeSemiBold
          ],
          "px-3 py-2",
          "bg-surface-contrast-black",
          "rounded-lg",
          "shadow-none",
          props.classNames?.content,
        ],
      }}
      {...props}
    />
  );
};

export default Tooltip;
