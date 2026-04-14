import {CryptoNamesEnum} from "@/shared/types/enums/crypto-names.enum";
import {ReactNode} from "react";

export type CryptoGradientBackgroundMapType = {
    [key in CryptoNamesEnum]: {
        background: ReactNode;
        linearGradient?: string;
    };
}