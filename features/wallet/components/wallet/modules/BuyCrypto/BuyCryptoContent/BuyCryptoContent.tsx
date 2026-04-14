import useWalletStore from "@/features/wallet/stores/wallet";
import Image from "next/image";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import Button from "@/components/ui/button/Button";
import ChangellyIcon from "@/components/ui/icons/ChangellyIcon";
import BuyCryptoInfo from "@/features/wallet/components/wallet/modules/BuyCrypto/BuyCryptoContent/components/BuyCryptoInfo/BuyCryptoInfo";
import { useBuyCrypto } from "@/features/wallet/components/wallet/modules/BuyCrypto/BuyCryptoContent/hooks/use-buy-crypto-hook/use-buy-crypto.hook";
import ChevronDownIcon from "@/components/ui/icons/ChevronDownIcon";
import { useViewport } from "@/hooks/use-viewport";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import {toKebabCase} from "@/lib/to-kebab-case";
import {useTranslations} from "next-intl";


const BuyCryptoContent = () => {
  const { isBuying, onClick, buyCryptoUrl, isLoading } = useBuyCrypto();
  const { isDesktop, isMobile, isTablet } = useViewport();
  const { selectedCryptoName, getSelectedCrypto } = useWalletStore();
  const { open } = useDialog();
  const imageSrc = `/icons/crypto/${toKebabCase(selectedCryptoName)}.svg`;
  const crypto = getSelectedCrypto();

  const onSelectClick = () => {
    if (isDesktop) return;
    open(DialogsEnum.WalletBuyCryptoSelectDialog, {});
  };
  const t = useTranslations();

  return (
    <div className="p-4 h-full flex flex-col justify-between">
      <div className="flex flex-col gap-4">
        {(isMobile || isTablet || (isDesktop && !isBuying)) && (
          <div
            onClick={onSelectClick}
            className="rounded-xl cursor-pointer lg:cursor-auto  flex items-center justify-between p-4 w-full bg-surface-contrast-light-20 lg:bg-surface-contrast-black-40 lg:border lg:border-stroke-light"
          >
            <div className="flex items-center gap-2">
              <Image
                src={imageSrc}
                width={24}
                height={24}
                alt={`${selectedCryptoName} Icon`}
              />
              <Typography
                type={TypographyTypeEnum.LabelOneMedium}
                htmlTag={TypographyHtmlTagEnum.Div}
              >
                {crypto?.shortName}
              </Typography>
            </div>
            <ChevronDownIcon className="flex-shrink-0 lg:hidden" />
          </div>
        )}
        {!isBuying && (
          <div className="p-4 pb-3 rounded-xl bg-surface-contrast-light-20 flex flex-col gap-5">
            <div className="flex justify-center pb-1 border-b border-stroke-light">
              <ChangellyIcon />
            </div>
            <BuyCryptoInfo />
          </div>
        )}
      </div>
      {isBuying && buyCryptoUrl && !isLoading && (
        <iframe
          className="mt-4 lg:m-0"
          width={"100%"}
          style={{ flexGrow: "1", height: "400px", borderRadius: "16px" }}
          frameBorder={"none"}
          allow={"camera"}
          src={buyCryptoUrl}
        >
          {t('common.canNotLoadWidget')}
        </iframe>
      )}
      {!isBuying && (
          <Button isLoading={isLoading} onClick={onClick} fullWidth={true}>
            {t('wallet.buyNow')}
          </Button>
        )}
    </div>
  );
};

export default BuyCryptoContent;
