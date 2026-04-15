import { FC } from "react";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type";
import CloseDialogButton from "@/components/ui/close-dialog-button/CloseDialogButton";

interface Props {
  title: string;
  dialogId: string;
}

const BaseAuthDialogHeader: FC<Props> = (props) => {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center justify-center gap-3">
        <img src="/logo.png" alt="Dreamzino" width={56} height={24} />
        <Heading tag={'span'} type={HeadingTypeEnum.HeadlineThreeSemiBold}>
          {props.title}
        </Heading>
      </div>
      <CloseDialogButton dialogId={props.dialogId} />
    </div>
  );
};

export default BaseAuthDialogHeader;
