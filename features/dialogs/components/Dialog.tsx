import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { IDialogProps } from "@/types/dialog-props";
import { Modal, ModalBody, ModalContent, ModalProps } from "@heroui/modal";
import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

type Props = PropsWithChildren &
  IDialogProps &
  Omit<ModalProps, "classNames"> & {
    title?: string;
    heading?: string;
    subtitle?: string;
    shouldRenderHeader?: boolean;
    shouldDisplayHeader?: boolean;
    headerOverlay?: boolean;
    bodyClassName?: string;
    description?: string;
    onClose?: () => void;
    classNames?: Record<string, string>;
  };

const Dialog = (props: Props) => {
  const { close } = useDialog();

  const {
    id,
    isOpen,
    title: titleProp,
    heading,
    subtitle,
    description,
    shouldRenderHeader: shouldRenderHeaderProp,
    shouldDisplayHeader,
    headerOverlay: _headerOverlay,
    bodyClassName,
    className,
    classNames,
    placement,
    onClose: onCloseProp,
    children,
    ...modalProps
  } = props;

  const onClose = () => {
    close(id);
    onCloseProp?.();
  };

  const shouldRenderHeader =
    shouldRenderHeaderProp ?? shouldDisplayHeader ?? true;
  const title = titleProp ?? heading ?? "";

  return (
    <Modal
      {...modalProps}
      placement={placement ?? "center"}
      classNames={{
        ...(classNames as Record<string, string> | undefined),
        backdrop: twMerge(
          "backdrop-blur-[0px] bg-[rgba(0,0,0,0.5)]",
          classNames?.backdrop,
        ),
        base: twMerge(
          "m-4 bg-[#151822] p-0 border-0",
          className,
          classNames?.base,
        ),
      }}
      hideCloseButton
      isOpen={isOpen}
      onClose={onClose}
    >
      <ModalContent>
        <ModalBody
          className={twMerge(
            "p-6 md:p-8 flex flex-col gap-5",
            bodyClassName,
            classNames?.body,
          )}
        >
          {shouldRenderHeader && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h2 className="font-alexandria font-semibold text-[18px] text-white">
                  {title}
                </h2>
                <button
                  onClick={onClose}
                  className="w-[30px] h-[30px] rounded-full border border-secondary-divider flex items-center justify-center cursor-pointer"
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L9 9M9 1L1 9"
                      stroke="#C6D0FF"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              {subtitle && (
                <p className="font-montserrat font-semibold text-[12.8px] text-secondary">
                  {subtitle}
                </p>
              )}
              {description && (
                <p className="font-montserrat text-[14px] text-secondary">
                  {description}
                </p>
              )}
            </div>
          )}
          {children}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default Dialog;
