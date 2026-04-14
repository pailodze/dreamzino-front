import React, { FC } from "react";

interface Props {
    className?: string;
}

const DepositSuccessIcon: FC<Props> = ({ className }) => {
    return (
        <svg
            width="25"
            height="25"
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M12.0066 3.00195C15.598 3.00195 18.5093 5.91331 18.5093 9.50466C18.5093 13.096 15.598 16.0074 12.0066 16.0074C8.41527 16.0074 5.50391 13.096 5.50391 9.50466C5.50391 5.91331 8.41527 3.00195 12.0066 3.00195"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M7.00391 16.0061H17.0081"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12.0041 7.02636V6.20062"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12.0041 11.9819V12.8076"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M10.5717 11.3922C10.7839 11.7544 11.1709 11.9783 11.5906 11.9818H12.4989C13.0937 11.9967 13.6026 11.5577 13.6752 10.9672C13.7478 10.3767 13.3603 9.82747 12.7797 9.69785L11.2323 9.30893C10.6584 9.17447 10.2775 8.6298 10.3483 8.04464C10.419 7.45949 10.9187 7.02125 11.508 7.02741H12.4164C12.8365 7.03025 13.224 7.2543 13.4361 7.61698"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18.0071 12.0059H19.0067C20.1117 12.0059 21.0075 12.9017 21.0075 14.0067V19.0088C21.0075 20.1138 20.1117 21.0096 19.0067 21.0096H5.00083C3.8958 21.0096 3 20.1138 3 19.0088V14.0067C3 12.9017 3.8958 12.0059 5.00083 12.0059H6.00037"
                stroke="#0ECC68"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default DepositSuccessIcon;
