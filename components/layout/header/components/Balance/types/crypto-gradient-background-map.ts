import {CryptoNamesEnum} from "@/types/enums/crypto-names";
import {ReactNode} from "react";

export type CryptoGradientBackgroundMapType = {
    [key in CryptoNamesEnum]: {
        background: ReactNode;
        linearGradient?: string;
    };
}