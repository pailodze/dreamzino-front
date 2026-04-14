import Drawer, { DrawerProps } from "@/shared/components/Drawers/Drawer";
import { FC } from "react";
import useWalletStore from "@/shared/stores/wallet.store";
import Image from "next/image";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { Button } from "@heroui/button";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import ArrowLeft from "@/shared/components/Icons/ArrowLeft";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

type Props = Omit<DrawerProps, "header"> & Partial<Pick<DrawerProps, "header">>;

const ContentDrawer: FC<Props> = (props) => {
  const { selectedCryptoName } = useWalletStore();
  const { close } = useDialog();
  const image = (
    <Image
      src={`/icons/wallet/${toKebabCase(selectedCryptoName)}.svg`}
      width={32}
      height={32}
      alt={`${selectedCryptoName} Icon`}
    />
  );

  const onClose = () => {
    close(props.id);
  };
  
  const onCloseButtonClick = () =>{
    close(DialogsEnum.WalletDrawer, false);
    onClose();
  }

  const startContent = (
    <Button
      onPress={onClose}
      className="min-w-0 min-h-0 w-8 h-8 p-1 bg-surface-contrast-light-20 rounded-lg"
    >
      <ArrowLeft />
    </Button>
  );

  return (
    <Drawer
      size={"full"}
      {...props}
      id={props.id}
      isOpen={props.isOpen}
      classNames={{
        ...props.classNames,
        body: `${props.classNames?.body} gap-0`,
      }}
      header={{
        title: selectedCryptoName,
        className: "p-4 md:pt-6 md:px-10 pb-0",
        startContent: startContent,
        image,
        ...props.header,
        onCloseButtonClick
      }}
    >
      <div className="mt-3 md:mt-4 h-[1px] flex-shrink-0 bg-stroke-light w-full"></div>
      {props.children}
    </Drawer>
  );
};

export default ContentDrawer;
