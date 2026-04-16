import { IDialogProps } from "@/types/dialog-props";
import { FC, PropsWithChildren, ReactNode } from "react";
import { DrawerBody, DrawerContent, DrawerHeader, Drawer as HeroUIDrawer, DrawerProps as HeroUIDrawerProps } from "@heroui/drawer";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { Button } from "@heroui/button";
import CloseIcon from "@/components/ui/icons/CloseIcon";
import { twMerge } from "tailwind-merge";

export type DrawerProps = IDialogProps &
    Omit<HeroUIDrawerProps, "header"> &
    PropsWithChildren & {
        title?: string;
        header?: {
            title?: string;
            className?: string;
            startContent?: ReactNode;
            image?: ReactNode;
            onCloseButtonClick?: () => void;
        };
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

    const { header, classNames, title, children, ...rest } = props;
    const onClose = () => close(props.id);

    return <HeroUIDrawer
      {...rest}
      onClose={onClose}
      isOpen={props.isOpen}
      hideCloseButton={true}
      classNames={{
        base: twMerge('bg-transparent', classNames?.base),
        backdrop: twMerge('bg-[rgba(0,0,0,0.5)]', classNames?.backdrop),
        wrapper: classNames?.wrapper,
      }}
    >
      <DrawerContent className={twMerge("p-0 bg-elevation rounded-t-[16px]", classNames?.content)}>
        {(title || header?.title) && (
          <DrawerHeader className={twMerge("p-4 pb-0 flex items-center justify-between", classNames?.header, header?.className)}>
            {header?.startContent}
            {header?.image}
            <h2 className="text-white font-gilroy font-bold text-[18px] leading-[28px]">
              {title ?? header?.title}
            </h2>
            <Button onPress={header?.onCloseButtonClick ?? onClose} className="w-10 h-10 min-h-10 min-w-10 p-[15.5px] bg-[#00000040] rounded-[12px]">
              <CloseIcon className="flex-shrink-0 w-[9px] h-[9px]" width="9" height="9" />
            </Button>
          </DrawerHeader>
        )}
        <DrawerBody className={twMerge("p-4 no-scrollbar overflow-y-auto overflow-x-visible", classNames?.body)}>
          {children}
        </DrawerBody>
      </DrawerContent>
    </HeroUIDrawer>
}

export default Drawer;
