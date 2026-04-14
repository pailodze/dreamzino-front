import { FC } from "react";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import CloseDialogButton from "@/shared/components/CloseDialogButton/CloseDialogButton";

interface Props {
  title: string;
  dialogId: string;
}

const Header: FC<Props> = (props) => {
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

export default Header;
