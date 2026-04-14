import {FC} from "react";
import LanguageItemFlag from "@/shared/components/Header/components/LanguageItemFlag/LanguageItemFlag";
import {useTranslations} from "next-intl";

interface Props {
    language: string;
}


const LanguageItem: FC<Props> = (props) => {
    const t = useTranslations('languageSwitcher');

    return (
        <a className="flex items-center text-sm  text-gray-400  hover:text-white">
            <div className="inline-flex items-center">
                <LanguageItemFlag language={props.language} className={'w-5'} />
                <span className="ml-2">{t(props.language)}</span>
            </div>
        </a>

    )
}

export default LanguageItem;