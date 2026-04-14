"use client";
import Button from "@/components/ui/button/Button";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size.enum";
import React, {FC} from "react";
import {cancelTransaction} from "@/features/profile/actions";
import {useTranslations} from "next-intl";

interface Props {
  transactionId: number;
}

const CancelButton: FC<Props> = (props) => {
  const t = useTranslations();
  return <Button variant={ButtonVariantEnum.Secondary} size={ButtonSizeEnum.Sm} onClick={() => cancelTransaction(props.transactionId)}>{t('transactions.cancel')}</Button>
}

export default CancelButton;
