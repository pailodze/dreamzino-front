import { Button } from "@heroui/button";
import { FC } from "react";
import { InputType } from "@/shared/components/PasswordInput/PasswordInput";
import ShowPasswordIcon from "@/shared/components/Icons/ShowPasswordIcon";
import HidePasswordIcon from "@/shared/components/Icons/HidePasswordIcon";
import Tooltip from "@/shared/components/Tooltip/Tooltip";
import { TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT } from "@/shared/components/Typography/constants/typography-map";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import clsx from "clsx";

interface Props {
  inputType: InputType;
  onClick: () => void;
}

const TogglePasswordVisibilityButton: FC<Props> = (props) => {
  const iconProps = {
    width: "20",
    height: "20",
    className:
      "flex-shrink-0",

  };

  return (
    <Tooltip
      placement={"bottom"}
      content={"Show Password"}
      closeDelay={30}
      className={clsx(
        TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[
          TypographyTypeEnum.CaptionThreeSemiBold
        ],
        "text-text-contrast",
      )}
      classNames={{
        content: 'py-2 px-4'
      }}
      showArrow={true}
    >
      <Button
        onPress={props.onClick}
        className={"p-1.5 flex-shrink-0 bg-surface-contrast-light-20  min-h-0 h-fit min-w-0 rounded-lg  [&_path]:data-[hover=true]:fill-icon-active"}
      >
        {props.inputType === "password" ? (
          <ShowPasswordIcon {...iconProps} />
        ) : (
          <HidePasswordIcon {...iconProps} />
        )}
      </Button>
    </Tooltip>
  );
};

export default TogglePasswordVisibilityButton;
