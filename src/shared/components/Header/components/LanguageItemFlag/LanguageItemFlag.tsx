import {FC} from "react";
import Image from "next/image";

interface Props {
    language: string;
    className?: string;
}

const LanguageItemFlag: FC<Props> = (props) => {
    const imgSrc = `/icons/flags/${props.language.toLowerCase()}.svg`

    return (
        <Image src={imgSrc} alt={`${props.language} Flag`} className={props.className} width={28} height={20} />
    )
}

export default LanguageItemFlag;