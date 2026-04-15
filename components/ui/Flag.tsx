"use client";
import { FC, useState } from "react";
import { COUNTRY_DIAL_CODES } from "@/lib/country-dial-codes";

interface Props {
    code: string;
    name: string;
    size?: number;
    className?: string;
}

const emojiFor = (code: string) => COUNTRY_DIAL_CODES.find(c => c.code === code.toUpperCase())?.flag ?? "🏳️";

const Flag: FC<Props> = ({ code, name, size = 16, className = "" }) => {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <span
                aria-label={name}
                className={`inline-flex items-center justify-center rounded-full overflow-hidden flex-shrink-0 ${className}`}
                style={{ width: size, height: size, fontSize: size, lineHeight: `${size}px` }}
            >
                {emojiFor(code)}
            </span>
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`https://hatscripts.github.io/circle-flags/flags/${code.toLowerCase()}.svg`}
            alt={name}
            width={size}
            height={size}
            className={`rounded-full object-cover flex-shrink-0 ${className}`}
            style={{ width: size, height: size }}
            onError={() => setFailed(true)}
            loading="lazy"
        />
    );
};

export default Flag;
