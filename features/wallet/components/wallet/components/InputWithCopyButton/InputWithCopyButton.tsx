import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import WalletInput from "@/features/wallet/components/wallet/components/WalletInput/WalletInput";
import { FC } from "react";
import { useTranslations } from "next-intl";
import { addToast } from "@heroui/toast";

interface Props {
  value: string;
  label: string;
}

const InputWithCopyButton: FC<Props> = (props) => {
  const t = useTranslations();

  const onClick = () => {
    navigator.clipboard.writeText(props.value).then(() => {
      addToast({
        color: "success",
        title: 'Copied to clipboard',
      });
    });
  };

  return (
    <div className="flex flex-col gap-2">

      <span className="font-gilroy font-semibold text-[14px] heading-[20px] text-white">
        {props.label}
      </span>
      <WalletInput
        button={{ content: t('common.copy'), onClick }}
        value={props.value}
      />
    </div>
  );
};

export default InputWithCopyButton;
