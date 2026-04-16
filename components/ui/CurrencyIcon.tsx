import { FC } from "react";
import { toKebabCase } from "@/lib/to-kebab-case";
import CoinGlyph from "@/components/ui/icons/glyphs/CoinGlyph";

interface Props {
    name?: string;
    size?: number;
    className?: string;
}

const CurrencyIcon: FC<Props> = ({ name, size = 16, className = "" }) => {
    if (!name) {
        return <CoinGlyph className={`text-secondary-icon flex-shrink-0 ${className}`} width={size} height={size}/>;
    }
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`/icons/crypto/${toKebabCase(name)}.svg`}
            alt={name}
            width={size}
            height={size}
            className={`rounded-full flex-shrink-0 ${className}`}
            style={{ width: size, height: size }}
        />
    );
};

export default CurrencyIcon;
