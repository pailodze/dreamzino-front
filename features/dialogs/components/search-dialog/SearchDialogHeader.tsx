import {FC} from "react";
import {useTranslations} from "next-intl";
import CloseDialogButton from "@/components/ui/close-dialog-button/CloseDialogButton";

interface Props {
    dialogId: string;
}

const SearchDialogHeader: FC<Props> = ({dialogId}) => {
    const t = useTranslations();

    return (
        <div className="flex items-center justify-between">
            <h2 className="font-montserrat font-semibold text-[18px] leading-[27px] text-white">
                {t("common.explore")}
            </h2>
            <CloseDialogButton dialogId={dialogId} />
        </div>
    );
};

export default SearchDialogHeader;
