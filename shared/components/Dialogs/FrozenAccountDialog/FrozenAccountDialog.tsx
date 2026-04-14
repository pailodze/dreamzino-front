"use client";
import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import Dialog from "@/shared/components/Dialogs/Dialog";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useTranslations } from "next-intl";

interface FrozenAccountDialogProps extends IDialogProps {
  reason?: string;
}

const FrozenAccountDialog: FC<FrozenAccountDialogProps> = (props) => {
  const t = useTranslations("auth");
  const { close } = useDialog();

  const onClose = () => {
    close(props.id);
  };

  return (
    <Dialog
      title={t("accountFrozenTitle")}
      classNames={{
        wrapper: "!gap-0",
        body: "!gap-2",
      }}
      id={props.id}
      isOpen={props.isOpen}
      onClose={onClose}
    >
      <div className="flex flex-col gap-4 w-full">
        <div className="flex flex-col items-center gap-3 w-full py-2">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center text-3xl">
            &#x1F6AB;
          </div>
          <h2 className="font-gilroy font-semibold text-[16px] leading-[20px] text-white text-center">
            {t("accountFrozen")}
          </h2>
          <p className="font-gilroy font-medium text-[14px] leading-[18px] text-text-secondary text-center">
            {t("accountFrozenDescription")}
          </p>
        </div>

        <Button onClick={onClose} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}>
          {t("understood")}
        </Button>
      </div>
    </Dialog>
  );
};

export default FrozenAccountDialog;
