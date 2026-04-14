import InputOtp from "@/shared/components/InputOtp/InputOtp";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { FC } from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useOtpForm } from "@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/OtpForm/hooks/use-otp-form.hook";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { useTranslations } from "next-intl";

interface Props {
  dialogId: string;
}

const OtpForm: FC<Props> = (props) => {
  const { close } = useDialog();
  const t = useTranslations();
  const { handleSubmit, onSubmit, control, formState, isLoading } = useOtpForm(
    () => close(props.dialogId),
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="flex flex-col items-start gap-2">
          <Typography
            className="!text-text-contrast"
            type={TypographyTypeEnum.CaptionThreeMedium}
            htmlTag={TypographyHtmlTagEnum.Div}
          >
            {t('security.twoFactorCode')}
          </Typography>
          <InputOtp
            control={control}
            length={6}
            classNames={{
              segmentWrapper: "sm:gap-3 md:gap-4 gap-1",
              segment:
                "w-6 h-6 sm:w-[52px] sm:h-[52px] data-[active=true]:scale-100 data-[focus-active=true]:scale-100",
            }}
            name={"totpCode"}
          />
        </div>
        <Button
          fullWidth={true}
          size={ButtonSizeEnum.Lg}
          variant={ButtonVariantEnum.Secondary}
          type={"submit"}
          isDisabled={!formState.isValid}
          isLoading={isLoading}
        >
          {t('profile.continue')}
        </Button>
      </div>
    </form>
  );
};

export default OtpForm;
