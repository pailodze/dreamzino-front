import Dialog from "@/shared/components/Dialogs/Dialog";
import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import useWalletStore from "@/shared/stores/wallet.store";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Image from "next/image";
import clsx from "clsx";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import {toKebabCase} from "@/shared/helpers/to-kebab-case.helper";

const BuyCryptoSelectDialog: FC<IDialogProps> = (props) => {
  const { cryptos, selectedCryptoName, setSelectedCryptoName } =
    useWalletStore();
  const { close } = useDialog();

  const onClick = (cryptoName: string) => {
    setSelectedCryptoName(cryptoName);
    close(props.id);
  };

  return (
    <Dialog
      placement={"bottom-center"}
      classNames={{
        body: "flex flex-col items-stretch gap-4",
        content: "pb-0 p-4",
        base: "bg-surface-contrast-light-20",
      }}
      shouldDisplayHeader={false}
      id={props.id}
      isOpen={props.isOpen}
    >
      <Heading tag={'span'} type={HeadingTypeEnum.HeadlineThreeSemiBold}>
        Select Crypto
      </Heading>
      <div className="flex flex-col gap-2 max-h-[328px] overflow-y-auto no-scrollbar">
        {cryptos.map((crypto) => {
          const isActive = crypto.name === selectedCryptoName;

          return (
            <div
              onClick={() => onClick(crypto.name)}
              className={clsx(
                "flex items-center justify-between transition-all py-2 px-3 rounded-xl",
                {
                  "bg-surface-contrast-light-15": isActive,
                  "bg-transparent hover:bg-surface-contrast-light-15":
                    !isActive,
                },
              )}
              key={crypto.name}
            >
              <div className="flex items-center gap-2">
                <Image
                  width={32}
                  height={32}
                  src={`/icons/crypto/${toKebabCase(crypto.name)}.svg`}
                  alt={`${crypto.name} Icon`}
                />
                {crypto.shortName}
              </div>
            </div>
          );
        })}
      </div>
    </Dialog>
  );
};

export default BuyCryptoSelectDialog;
