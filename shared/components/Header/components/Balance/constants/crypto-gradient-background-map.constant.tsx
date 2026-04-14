import UsdtBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/UsdtBackgroundIcon";
import BitcoinBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/BitcoinBackgroundIcon";
import EthereumBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/EthereumBackgroundIcon";
import UsdcBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/UsdcBackgroundIcon";
import TrxBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/TrxBackgroundIcon";
import LitecoinBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/LitecoinBackgroundIcon";
import DogecoinBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/DogecoinBackgroundIcon";
import RippleBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/RippleBackgroundIcon";
import BitcoinCashBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/BitcoinCashBackgroundIcon";
import PolBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/PolBackgroundIcon";
import SolanaBackgroundIcon from "@/shared/components/Icons/CryptoBackgrounds/SolanaBackgroundIcon";
import { CryptoGradientBackgroundMapType } from "@/shared/components/Header/components/Balance/types/crypto-gradient-background-map.type";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";

export const CRYPTO_GRADIENT_BACKGROUND_MAP: CryptoGradientBackgroundMapType = {
  [CryptoNamesEnum.Usdt]: {
    background: <UsdtBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #337089, #1C334A, #13132F)",
  },
  [CryptoNamesEnum.Bitcoin]: {
    background: <BitcoinBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #8A6733, #714A10, #13132F)",
  },
  [CryptoNamesEnum.Ethereum]: {
    background: <EthereumBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #7894F0, #202F65, #13132F)",
  },
  [CryptoNamesEnum.Usdc]: {
    background: <UsdcBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #518DD7, #162F50, #13132F)",
  },
  [CryptoNamesEnum.Trx]: {
    background: <TrxBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #6C081A, #530B18, #13132F)",
  },
  [CryptoNamesEnum.Litecoin]: {
    background: <LitecoinBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #9B9B9B, #6C6C6C, #13132F)",
  },
  [CryptoNamesEnum.Dogecoin]: {
    background: <DogecoinBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #8A7B33, #5E531D, #13132F)",
  },
  [CryptoNamesEnum.Ripple]: {
    background: <RippleBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #575C7A, #3A3E56, #13132F)",
  },
  [CryptoNamesEnum.BitcoinCash]: {
    background: <BitcoinCashBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #658A33, #2F480F, #13132F)",
  },
  [CryptoNamesEnum.Pol]: {
    background: <PolBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #8148E6, #441599, #13132F)",
  },
  [CryptoNamesEnum.Solana]: {
    background: <SolanaBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #5B9FC3, #295770, #13132F)",
  },
  [CryptoNamesEnum.BNB]: {
    background: <DogecoinBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #8A7B33, #5E531D, #13132F)",
  },
  [CryptoNamesEnum.USD]: {
    background: <UsdcBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #2E7D32, #1B5E20, #13132F)",
  },
  [CryptoNamesEnum.EUR]: {
    background: <UsdcBackgroundIcon className="h-8 md:h-10" />,
    linearGradient: "linear-gradient(to right, #1A47B8, #0D2A6E, #13132F)",
  },
};
