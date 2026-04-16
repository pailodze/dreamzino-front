"use client";
import { FC, useState } from "react";

interface Props {
    code: string;
    name: string;
    size?: number;
    className?: string;
}

const Flag: FC<Props> = ({ code, name, size = 16, className = "" }) => {
    const [failed, setFailed] = useState(false);

    if (failed || !code) {
        return (
            <span
                aria-label={name}
                className={`inline-flex items-center justify-center rounded-full bg-card-light flex-shrink-0 ${className}`}
                style={{ width: size, height: size }}
            />
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`/icons/flags/${code.toLowerCase()}.png`}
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
