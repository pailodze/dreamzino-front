import { FC, SVGProps } from "react";

const PhoneGlyph: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M2.92 6.064a10.24 10.24 0 0 0 4.45 4.45l1.486-1.486a.67.67 0 0 1 .69-.162 7.72 7.72 0 0 0 2.415.385c.368 0 .669.3.669.669v2.357a.67.67 0 0 1-.669.669C5.4 12.946 0 7.547 0 1c0-.368.3-.669.669-.669h2.364c.368 0 .669.3.669.669 0 .839.134 1.65.385 2.415a.67.67 0 0 1-.162.69L2.92 6.064Z" fill="currentColor"/>
    </svg>
);

export default PhoneGlyph;
