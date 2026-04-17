"use client";

import { FC, useState } from "react";
import type { PaymentMethod } from "../../types/payment-method";
import type { PaymentMethodId } from "../../types/payment-method-id";
import MethodRow from "./MethodRow";
import BalanceLabel from "./BalanceLabel";
import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";

interface Props {
  methods: PaymentMethod[];
  balanceUsd: number;
  title: string;
  onSelectMethod: (id: PaymentMethodId) => void;
  initialVisibleCount?: number;
}
 
const MethodList: FC<Props> = ({ methods, balanceUsd, title, onSelectMethod, initialVisibleCount = 4 }) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? methods : methods.slice(0, initialVisibleCount);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <span className="font-montserrat font-semibold text-[12.8px] leading-[17.92px] text-secondary">{title}</span>
        <BalanceLabel balanceUsd={balanceUsd} />
      </div>
      <div className="flex flex-col gap-3">
        {visible.map((m) => (
          <MethodRow key={m.id} method={m} onClick={onSelectMethod} />
        ))}
      </div>
      {!showAll && methods.length > initialVisibleCount && (
        <Button
          type="button"
          variant={ButtonVariantEnum.Ghost}
          size={ButtonSizeEnum.Large}
          onClick={() => setShowAll(true)}
          className="w-full md:w-auto self-center py-3 px-12 h-[45px] mt-10 rounded-full font-montserrat font-semibold text-[14px] leading-[21px] text-secondary transition-colors"
        >
          View All
        </Button>
      )}
    </div>
  );
};

export default MethodList;
