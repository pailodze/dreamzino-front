'use client'
import {Link} from "@/i18n/navigation";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size.enum";
import Button from "@/components/ui/button/Button";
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