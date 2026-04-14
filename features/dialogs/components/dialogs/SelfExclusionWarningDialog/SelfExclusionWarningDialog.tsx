"use client";
import { FC } from "react";
import { IDialogProps } from "@/types/dialog-props";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";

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
