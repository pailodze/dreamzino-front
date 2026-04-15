import { FC } from "react";

interface Props {
    code: string;
    name: string;
    size?: number;
    className?: string;
}

const Flag: FC<Props> = ({ code, name, size = 16, className = "" }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
        src={`https://hatscripts.github.io/circle-flags/flags/${code.toLowerCase()}.svg`}
        alt={name}
        width={size}
        height={size}
        className={`rounded-full object-cover flex-shrink-0 ${className}`}
        style={{ width: size, height: size }}
    />
);

export default Flag;
