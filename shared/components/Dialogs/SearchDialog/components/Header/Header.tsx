import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import CloseDialogButton from "@/shared/components/CloseDialogButton/CloseDialogButton";
import {FC} from "react";
import {useTranslations} from "next-intl";

interface Props {
    dialogId: string;
}

const Header: FC<Props> = (props) => {
  const t = useTranslations();
  return (
    <div className="flex items-center justify-between">
      <div></div>
      <Heading type={HeadingTypeEnum.HeadlineThreeSemiBold} tag={"h5"}>
        {t('common.explore')}
      </Heading>
      <CloseDialogButton dialogId={props.dialogId} />
    </div>
  );
};

export default Header;
