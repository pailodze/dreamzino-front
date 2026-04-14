import { FC } from "react";
import { Modal, ModalContent, ModalHeader } from "@heroui/modal";
import { useForm } from "react-hook-form";
import SearchInput from "@/components/ui/input/SearchInput/SearchInput";
import { Button } from "@heroui/button";
import LanguagePicker from "@/features/dialogs/components/dialogs/LanguageSwitcherDialog/LanguagePicker/LanguagePicker";

interface Props {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void | undefined;
}

const LanguageSwitcherDialog: FC<Props> = (props) => {
  const { control, watch } = useForm<{ search: string }>({
    defaultValues: { search: "" },
  });
  const search = watch("search");

  return (
    <Modal
      isOpen={props.isOpen}
      hideCloseButton={true}
      onOpenChange={props.onOpenChange}
      className="bg-surface-contrast-light-30 max-w-[390px] border border-stroke-light "
    >
      <ModalContent>
        <ModalHeader className="p-4 pt-6">
          <div className="flex gap-3 items-center w-full">
            <div className="max-w-[314px] w-full">
              <SearchInput
                name="search"
                control={control}
                placeholder="Search"
                className="min-w-0 w-full"
              />
            </div>
            <Button
              className="bg-button-secondary min-w-0   rounded-lg w-[32px] h-[32px] flex items-center justify-center !p-1"
              onPress={() => props.onOpenChange(false)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 8L16 16"
                  stroke="#F9F9F9"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 8L8 16"
                  stroke="#F9F9F9"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>
        </ModalHeader>
        <LanguagePicker search={search} />
      </ModalContent>
    </Modal>
  );
};

export default LanguageSwitcherDialog;
