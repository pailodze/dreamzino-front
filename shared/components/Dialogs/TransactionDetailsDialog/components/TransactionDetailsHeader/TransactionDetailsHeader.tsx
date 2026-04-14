import {FC} from "react";
import {ITransactionDetails} from "@/shared/types/interfaces/transaction-details";
import Typography from "@/shared/components/Typography/Typography";
import {TypographyTypeEnum} from "@/shared/components/Typography/types/enums/typography-type.enum";
import {HeadingTypeEnum} from "@/shared/components/Heading/types/enums/heading-type.enum";
import Heading from "@/shared/components/Heading/Heading";
import {TypographyHtmlTagEnum} from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Image from "next/image";
import {formatNumber} from "@/shared/helpers/format-number";
import TagWithCopy from "@/shared/components/Dialogs/TransactionDetailsDialog/components/TagWithCopy/TagWithCopy";
import TransactionStatus
  from "@/app/[locale]/(main)/profile/transactions/components/TransactionStatus/TransactionStatus";
import dayjs from "dayjs";
import clsx from "clsx";
import {TransactionTypeEnum} from "@/shared/types/enums/transaction-type.enum";

interface Props {
  transaction: ITransactionDetails
}

const TransactionDetailsHeader: FC<Props> = (props) => {
  const { transaction } = props;


  return (
    <div className="flex flex-col w-full gap-8">
      <div className={'flex justify-center items-center gap-3'}>

        <Image src={`/icons/crypto/${transaction.cryptoCurrency.shortName.toLowerCase()}.svg`} alt={transaction.cryptoCurrency.shortName} width={40} height={40} />
        <Heading
          tag={'h2'}
          type={HeadingTypeEnum.HeadlineTwoBold}
          className="text-text-primary"
        >
          <span className={clsx({
            'text-text-succes': transaction.transactionType === TransactionTypeEnum.Deposit,
            'text-text-error': transaction.transactionType === TransactionTypeEnum.Withdrawal,
          })}>{transaction.transactionType === TransactionTypeEnum.Withdrawal ? '-' : '+'}{formatNumber(transaction.amount, '1.2-8', 'en-US')} {transaction.cryptoCurrency.shortName}</span>
        </Heading>
      </div>

      <div className="grid grid-cols-2 gap-4 justify-between items-center bg-surface-contrast-light-15 rounded-2xl p-6">
        <Typography color={'text-text-contrast'} type={TypographyTypeEnum.BodySecondMedium} htmlTag={TypographyHtmlTagEnum.Div} >
          Status:
        </Typography>
        <div className={'text-right'}>
          <TransactionStatus transactionStatus={transaction.transactionStatus} />
        </div>

        <Typography color={'text-text-contrast'} type={TypographyTypeEnum.BodySecondMedium} htmlTag={TypographyHtmlTagEnum.Div} >
          Txid:
        </Typography>
        <div className={'flex justify-end'}>
          <TagWithCopy value={transaction.txId} />
        </div>

        <Typography color={'text-text-contrast'} type={TypographyTypeEnum.BodySecondMedium} htmlTag={TypographyHtmlTagEnum.Div} >
          Order ID:
        </Typography>
        <div className={'flex justify-end'}>
          <TagWithCopy value={transaction.orderId} />
        </div>

        <Typography color={'text-text-contrast'} type={TypographyTypeEnum.BodySecondMedium} htmlTag={TypographyHtmlTagEnum.Div} >
          Time:
        </Typography>
        <div className={'text-right'}>
          {dayjs(transaction.createdAt).format('DD MMM YYYY, HH:mm:ss')}
        </div>
      </div>
    </div>
  );
}

export default TransactionDetailsHeader;
