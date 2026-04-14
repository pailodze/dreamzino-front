import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { FC, PropsWithChildren } from "react";
import { DrawerBody, DrawerContent, DrawerHeader, Drawer as HeroUIDrawer, DrawerProps as HeroUIDrawerProps } from "@heroui/drawer";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { Button } from "@heroui/button";
import CloseIcon from "@/shared/components/Icons/CloseIcon";
import clsx from "clsx";

export type DrawerProps = IDialogProps &
    HeroUIDrawerProps &
    PropsWithChildren & {
        title?: string;
        classNames?: {
            base?: string;
            backdrop?: string;
            wrapper?: string;
            content?: string;
            header?: string;
            body?: string;
            footer?: string;
        };
    }

const Drawer: FC<DrawerProps> = (props) => {
    const { close } = useDialog();

    const onClose = () => close(props.id);

    return <HeroUIDrawer
      {...props}
      onClose={onClose}
      isOpen={props.isOpen}
      hideCloseButton={true}
      classNames={{
        base: clsx(props.classNames?.base, 'bg-transparent'),
        backdrop: clsx('backdrop-blur-[4px] bg-overlay !backdrop-opacity-100', props.classNames?.backdrop),
        wrapper: props.classNames?.wrapper,
      }}
    >
      <DrawerContent className={clsx("p-0 bg-elevation rounded-t-[16px]", props.classNames?.content)}>
        {props.title && (
          <DrawerHeader className={clsx("p-4 pb-0 flex items-center justify-between", props.classNames?.header)}>
            <h2 className="text-white font-gilroy font-bold text-[18px] leading-[28px]">
              {props.title}
            </h2>
            <Button onPress={onClose} className="w-10 h-10 min-h-10 min-w-10 p-[15.5px] bg-[#00000040] rounded-[12px]">
              <CloseIcon className="flex-shrink-0 w-[9px] h-[9px]" width="9" height="9" />
            </Button>
          </DrawerHeader>
        )}
        <DrawerBody className={clsx("p-4 no-scrollbar overflow-y-auto overflow-x-visible", props.classNames?.body)}>
          {props.children}
        </DrawerBody>
      </DrawerContent>
    </HeroUIDrawer>
}

export default Drawer;