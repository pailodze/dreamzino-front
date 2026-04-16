import { FC, SVGProps } from "react";

const PostcodeGlyph: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="16" height="4" viewBox="0 0 16 4" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="4.3" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="8.7" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="13" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
    </svg>
);

export default PostcodeGlyph;
