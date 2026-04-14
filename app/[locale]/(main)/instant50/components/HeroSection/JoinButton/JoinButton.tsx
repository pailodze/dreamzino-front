'use client';

import { useTranslations } from 'next-intl';
import Button from '@/shared/components/Button/Button';
import { ButtonVariantEnum } from '@/shared/components/Button/types/enums/button-variant.enum';
import { ButtonSizeEnum } from '@/shared/components/Button/types/enums/button-size.enum';

const JoinButton = () => {
    const t = useTranslations('instant50');

    const handleClick = () => {
        document.getElementById('email-verify')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <Button
            variant={ButtonVariantEnum.Primary}
            size={ButtonSizeEnum.Large}
            onClick={handleClick}
            className="w-full md:w-fit px-8"
        >
            {t('heroCta')}
        </Button>
    );
};

export default JoinButton;
