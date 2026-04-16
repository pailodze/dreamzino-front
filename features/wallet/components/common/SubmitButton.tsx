"use client";

import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  label: string;
  onClick: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
}

const SubmitButton: FC<Props> = ({ label, onClick, isLoading, isDisabled }) => (
  <div className="px-4">
    <Button
      variant={ButtonVariantEnum.Primary}
      size={ButtonSizeEnum.Lg}
      fullWidth
      onClick={onClick}
      isLoading={isLoading}
      isDisabled={isDisabled}
    >
      {label}
    </Button>
  </div>
);

export default SubmitButton;
