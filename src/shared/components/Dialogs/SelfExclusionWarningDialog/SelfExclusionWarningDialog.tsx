"use client";
import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import Dialog from "@/shared/components/Dialogs/Dialog";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";

const SelfExclusionWarningDialog: FC<IDialogProps> = (props) => {
  const t = useTranslations();
  const { close } = useDialog();
  const router = useRouter();

  const onClick = () => {
    router.replace("/casino");
    close(props.id);
  };

  return (
    <Dialog
      title={t("profile.selfExclusionDialogTitle")}
      classNames={{
        wrapper: "!gap-0",
        body: "!gap-2",
      }}
      id={props.id}
      isOpen={props.isOpen}
      onClose={onClick}
    >
      <div className="flex flex-col gap-4 w-full">
        <div className="flex flex-col items-center gap-1 w-full">
          <h2 className="font-gilroy font-semibold text-[16px] leading-[20px] text-white">
            {t("profile.selfExclusionHeading")}
          </h2>
          <p className="font-gilroy font-medium text-[14px] leading-[18px] text-text-secondary text-center">
            {t("profile.selfExclusionDescription")}
          </p>
        </div>

        <Button onClick={onClick} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}>
          {t("profile.backToLobby")}
        </Button>
      </div>
    </Dialog>
  );
};

export default SelfExclusionWarningDialog;
