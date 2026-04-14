'use client'
import {Link} from "@/i18n/navigation";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import Button from "@/shared/components/Button/Button";
import {useTranslations} from "next-intl";

const WagerMoreButton = () => {
    const t = useTranslations('vipClub');
    return (
        <Button as={Link} href={'/slots/all'} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Small}>
            {t('wagerMore')}
        </Button>
    )
}

export default WagerMoreButton;