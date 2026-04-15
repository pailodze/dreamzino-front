import { FC, ReactNode } from "react";
import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import BaseAuthDialogHeader from "@/features/auth/components/base-auth-dialog/BaseAuthDialogHeader";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { useTranslations } from "next-intl";

interface Props {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  caption?: ReactNode;
  id: string;
}

const BaseAuthDialog: FC<Props> = (props) => {
  const { close } = useDialog();
  const t = useTranslations();

  return (
    <Modal
      className={
        "max-w-[708px] p-0 m-0 md:max-h-[712px] md:h-full overflow-y-auto no-scrollbar"
      }
      hideCloseButton={true}
      size={"xl"}
      isOpen={props.isOpen}
      onClose={() => close(props.id)}
      placement={"top-center"}
    >
      <ModalContent>
        <ModalBody className="p-0 m-0 bg-surface-contrast-black-40">
          <div className="flex items-start w-full justify-start">
            <div className="md:flex hidden flex-shrink-0 w-[280px] h-full bg-card items-center justify-center">
              <img src="/logo.png" alt="Dreamzino" className="w-40" />
            </div>
            <div className="p-4 md:p-5 h-full w-full flex justify-between flex-col md:gap-0 gap-6">
              <div className="flex flex-col w-full items-center justify-center gap-5 md:gap-6">
                <BaseAuthDialogHeader
                  title={t(props.title)}
                  dialogId={props.id}
                />
                {props.children}
              </div>
              <div className="w-full flex flex-col items-center justify-center gap-3">
                {props?.caption}
              </div>
            </div>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default BaseAuthDialog;
