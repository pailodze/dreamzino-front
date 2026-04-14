import {FC} from "react";
import {ITransactionProgress} from "@/types/transaction-progress-interface";
import TransactionDetailsProgressStatus
  from "@/features/dialogs/components/dialogs/TransactionDetailsDialog/components/TransactionDetailsProgressStatus/TransactionDetailsProgressStatus";
import Typography from "@/components/ui/typography/Typography";
import {TypographyHtmlTagEnum} from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import {TypographyTypeEnum} from "@/components/ui/typography/types/enums/typography-type.enum";

interface Props {
  progress: ITransactionProgress
  inProgressStepIndex: number;
  stepIndex: number;
}

const TransactionProgressStep: FC<Props> = (props) => {
  const { progress, inProgressStepIndex, stepIndex } = props;

  return (
    <li className="mb-10 ms-6 flex items-center">
      <TransactionDetailsProgressStatus transactionStatus={progress.status} inProgressStepIndex={inProgressStepIndex} stepIndex={stepIndex} />
      <div className={'flex justify-between w-full ml-3'}>
        <div className={'flex flex-col'}>
          <h3 className="text-text-primary">{progress.title}</h3>
          <Typography className={'color-[#949494]'} type={TypographyTypeEnum.BodyFourMedium} htmlTag={TypographyHtmlTagEnum.Paragraph}>
            {progress.message}
          </Typography>
        </div>
        <div className={'flex items-center'}>
          <p className="text-sm">{progress.updatedAt}</p>
        </div>
      </div>
    </li>
  )
}

export default TransactionProgressStep;
