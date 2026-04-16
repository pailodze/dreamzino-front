import { FC, SVGProps } from "react";

const UserGlyph: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6.5 7.5c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3Zm0 1.2c-2.003 0-6 1.005-6 3v1.2c0 .332.268.6.6.6h10.8a.6.6 0 0 0 .6-.6V11.7c0-1.995-3.997-3-6-3Z" fill="currentColor"/>
    </svg>
);

export default UserGlyph;
