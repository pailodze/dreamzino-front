import React, { FC } from "react";

export interface DotButtonProps {
    selected: boolean;
    onClick: () => void;
    children?: React.ReactNode;
}

const DotButton: FC<DotButtonProps> = (props) => {
    return (
        <button
            type="button"
            onClick={props.onClick}
            style={{
                width: props.selected ? 10 : 8,
                height: props.selected ? 10 : 8,
                borderRadius: 9999,
                backgroundColor: props.selected ? "#4666FF" : "#FFFFFF",
                opacity: props.selected ? 1 : 0.3,
                transition: "all 300ms ease",
                transform: "translateZ(0)",
                willChange: "width, height, opacity, background-color",
                WebkitBackfaceVisibility: "hidden",
                backfaceVisibility: "hidden",
            }}
            className="flex-shrink-0 mx-0.5"
            aria-label="Go to slide"
        >{props?.children}</button>
    );
};


export default DotButton;
