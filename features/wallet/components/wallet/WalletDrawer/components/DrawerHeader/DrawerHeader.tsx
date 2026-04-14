import { FC, ReactNode } from "react";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import CloseDialogButton from "@/components/ui/close-dialog-button/CloseDialogButton";
import clsx from "clsx";

export interface DrawerHeaderProps {
  title: string;
  drawerId?: string;
  startContent?: ReactNode;
  className?: string;
  image?: ReactNode;
  onCloseButtonClick?: () => void;
}

const DrawerHeader: FC<DrawerHeaderProps> = (props) => {
  return (
    <div
      className={clsx("flex items-center justify-between", props?.className)}
    >
      <div className="flex gap-3 items-center">
        {props?.startContent}
        <div className="flex items-center gap-2">
          {props?.image}
          <Heading tag={'span'} type={HeadingTypeEnum.HeadlineThreeBold}>
            {props.title}
          </Heading>
        </div>
      </div>
      <CloseDialogButton
        onCloseButtonClick={props.onCloseButtonClick}
        dialogId={props.drawerId}
      />
    </div>
  );
};

export default DrawerHeader;
