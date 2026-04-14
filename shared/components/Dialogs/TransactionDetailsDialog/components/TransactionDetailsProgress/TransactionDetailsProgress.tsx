import {FC} from "react";
import {ITransactionDetails} from "@/shared/types/interfaces/transaction-details";
import {HeadingTypeEnum} from "@/shared/components/Heading/types/enums/heading-type.enum";
import Heading from "@/shared/components/Heading/Heading";
import TransactionProgressStep
  from "@/shared/components/Dialogs/TransactionDetailsDialog/components/TransactionProgressStep/ProgressStep";
import {TransactionProgressEnum} from "@/shared/types/enums/transaction-progress.enum";

interface Props {
  transaction: ITransactionDetails
}

const TransactionDetailsProgress: FC<Props> = (props) => {
  const { transaction } = props;

  if (!transaction || !transaction.progresses) {
    return;
  }
  const inProgressStepIndex = transaction.progresses.findIndex(
    (step) => step.status === TransactionProgressEnum.NOT_REACHED
  )

  return (
    transaction.progresses.length > 0 && (
      <div className={'flex flex-col gap-6 w-full'}>
        <Heading type={HeadingTypeEnum.HeadlineFiveBold} tag={'h5'} className={'text-left'}>Order Progress</Heading>
        <div className={'w-full'}>
          <ol className="ml-5 relative text-gray-500 border-s border-dashed border-gray-700">
            {transaction.progresses.map((step, index) => (
              <TransactionProgressStep progress={step} key={index} inProgressStepIndex={inProgressStepIndex} stepIndex={index} />
            ))}
          </ol>
        </div>
      </div>
    )
  );
}

export default TransactionDetailsProgress;
