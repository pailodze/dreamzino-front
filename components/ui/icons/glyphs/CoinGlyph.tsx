import { FC, SVGProps } from "react";

const CoinGlyph: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M7 0a7 7 0 1 0 0 14A7 7 0 0 0 7 0Zm.68 10.4v.88H6.4v-.85c-.86-.07-1.69-.38-2.24-.81l.48-1.04c.58.4 1.34.68 2.05.71V7.55c-1.2-.29-2.37-.7-2.37-2.06 0-1.06.77-1.98 2.08-2.2V2.4h1.28v.87c.67.05 1.35.23 1.87.5l-.44 1.05c-.48-.22-1-.37-1.47-.43v1.78c1.2.28 2.38.68 2.38 2.03 0 1.04-.76 1.97-2.04 2.21Z" fill="currentColor"/>
    </svg>
);

export default CoinGlyph;
