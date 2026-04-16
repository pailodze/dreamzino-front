import { FC, SVGProps } from "react";

const AddressGlyph: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fillRule="evenodd" clipRule="evenodd" d="M6.5 0C2.91 0 0 2.91 0 6.5c0 4.875 6.5 9.5 6.5 9.5S13 11.375 13 6.5C13 2.91 10.09 0 6.5 0Zm0 8.84A2.34 2.34 0 1 1 6.5 4.16a2.34 2.34 0 0 1 0 4.68Z" fill="currentColor"/>
    </svg>
);

export default AddressGlyph;
