"use client";
import { TransactionStatusEnum } from "@/types/enums/transaction-status";
import { toKebabCase } from "@/lib/to-kebab-case";
import { FC } from "react";
import { WarningIcon } from "@heroui/shared-icons";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import clsx from "clsx";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { formatNumber } from "@/lib/format-number";
import { useToasts } from "@/features/notifications/hooks/use-toasts/use-toasts.hook";
import CloseDialogIcon from "@/components/ui/icons/CloseDialogIcon";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { ITransactionToast } from "@/types/transaction-toast";
import DepositSucceedIcon from "@/components/ui/icons/DepositSucceedIcon";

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
