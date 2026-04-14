"use client";
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import React, {FC} from "react";
import {cancelTransaction} from "@/shared/actions/user.actions";
import {useTranslations} from "next-intl";

interface Props {
  transactionId: number;
}

const CancelButton: FC<Props> = (props) => {
  const t = useTranslations();
  return <Button variant={ButtonVariantEnum.Secondary} size={ButtonSizeEnum.Sm} onClick={() => cancelTransaction(props.transactionId)}>{t('transactions.cancel')}</Button>
}

export default CancelButton;
