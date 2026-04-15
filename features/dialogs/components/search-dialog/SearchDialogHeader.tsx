import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type";
import CloseDialogButton from "@/components/ui/close-dialog-button/CloseDialogButton";
import {FC} from "react";
import {useTranslations} from "next-intl";

interface Props {
    dialogId: string;
}

const SearchDialogHeader: FC<Props> = (props) => {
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

export default SearchDialogHeader;
