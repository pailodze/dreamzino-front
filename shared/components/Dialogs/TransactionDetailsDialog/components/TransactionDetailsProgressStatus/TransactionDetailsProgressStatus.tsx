import {FC} from "react";
import clsx from "clsx";
import Image from "next/image";
import {TransactionProgressEnum} from "@/shared/types/enums/transaction-progress.enum";
import {Spinner} from "@heroui/spinner";

interface Props {
  transactionStatus: TransactionProgressEnum,
  inProgressStepIndex: number
  stepIndex: number
}

const TransactionDetailsProgressStatus: FC<Props> = (props) => {
  const { transactionStatus, inProgressStepIndex, stepIndex } = props;

  const inProgress = transactionStatus === TransactionProgressEnum.NOT_REACHED && inProgressStepIndex === stepIndex;
  const reached = transactionStatus === TransactionProgressEnum.REACHED;

  return (
    <div className={clsx("absolute flex items-center justify-center w-8 h-8 rounded-full -start-4 ring-4", {
      "ring-yellow-100/20 bg-yellow-500": inProgress,
      "ring-greens/20 bg-greens": reached,
      "ring-gray-200/20 bg-gray-500": !inProgress && !reached,
    })}>
      {inProgress && (
        <div className={'-mt-[18px]'}>
          <Spinner classNames={{}} variant="dots" color={'default'} size={"sm"} className={'scale-125'} />
        </div>
      )}

      {!inProgress && (
        <Image src={'/icons/success.svg'} alt={transactionStatus + ''} width={20} height={20}/>
      )}
    </div>
  );
}

export default TransactionDetailsProgressStatus;
