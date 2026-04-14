"use client";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { FC } from "react";
import { WarningIcon } from "@heroui/shared-icons";
import Image from "next/image";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import clsx from "clsx";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { formatNumber } from "@/shared/helpers/format-number";
import { useToasts } from "@/shared/hooks/use-toasts/use-toasts.hook";
import CloseDialogIcon from "@/shared/components/Icons/CloseDialogIcon";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { ITransactionToast } from "@/shared/types/interfaces/transaction-toast.interface";
import DepositSucceedIcon from "@/shared/components/Icons/DepositSucceedIcon";

const DepositToast: FC<ITransactionToast> = (props) => {
  const { removeToast } = useToasts();
  const { open } = useDialog();

  const onCloseClick = () => {
    removeToast(props.orderId);
  };

  const onViewDetailsClick = () => {
    open(DialogsEnum.TransactionDetailsDialog, { orderId: props.orderId });
  };

  const imageSrc = `/icons/crypto/${toKebabCase(props.cryptoCurrencyName)}.svg`;
  const isTransactionPending =
    props.transactionStatus === TransactionStatusEnum.Pending;
  const title = isTransactionPending
    ? "Deposit Is Pending!"
    : "Deposit successful!";
  const description = isTransactionPending
    ? "Your deposit is pending"
    : "Deposit Confirmed!";
  const icon = isTransactionPending ? (
    <div className="w-10 h-10 bg-[#FFA5004D] rounded-full flex items-center justify-center flex-shrink-0">
      <WarningIcon
        width={24}
        height={24}
        className="[&_path]:!fill-icon-warning"
      />
    </div>
  ) : (
    <div className="w-10 h-10 rounded-full bg-greens/10 flex items-center justify-center flex-shrink-0">
      <DepositSucceedIcon />
    </div>
  );

  return (
    <div className="flex w-[276px] md:w-[403px] gap-2 py-3.5 px-4 rounded-xl bg-surface-contrast-light-30 border-1 border-stroke-light">
      {icon}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Heading
            type={HeadingTypeEnum.HeadlineFiveMedium}
            tag={"h2"}
            className={clsx({
              "!text-text-warning": isTransactionPending,
              "!text-text-succes": !isTransactionPending,
            })}
          >
            {title}
          </Heading>
          <div className="flex gap-1 min-w-[163px] lg:min-w-[291px]">
            <Image
              width={18}
              height={18}
              src={imageSrc}
              className='w-[18px] h-[18px]'
              alt={`${props.cryptoCurrencyName} Image`}
            />
            <div className='flex gap-1'>
              <Typography
                  type={TypographyTypeEnum.BodySecondBold}
                  htmlTag={TypographyHtmlTagEnum.h4}
              >
                {formatNumber(props.amount, props.digitsInfo)}
              </Typography>
              <Typography
                  type={TypographyTypeEnum.BodyThreeMedium}
                  htmlTag={TypographyHtmlTagEnum.h4}
                  className="!text-text-contrast"
              >
                {description}
              </Typography>
            </div>
          </div>
        </div>
        <Button
          onClick={onViewDetailsClick}
          className='!py-1.5 !px-4 max-w-[130px] w-full'
          variant={ButtonVariantEnum.Secondary}
        >
          View Details
        </Button>
      </div>
      <div onClick={onCloseClick} className="cursor-pointer">
        <CloseDialogIcon />
      </div>
    </div>
  );
};

export default DepositToast;
