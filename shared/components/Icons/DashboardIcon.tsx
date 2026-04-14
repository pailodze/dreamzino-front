import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const DashboardIcon: FC<IIconProps> = ({ color = 'white' }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.992 10.0001C10.8885 10.0045 9.99707 10.9019 10 12.0054C10.0029 13.1089 10.8991 14.0015 12.0027 14.0001C13.1062 13.9986 14 13.1036 14 12.0001C14.003 11.4673 13.7922 10.9557 13.4147 10.5797C13.0373 10.2037 12.5247 9.99494 11.992 10.0001" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.06071 12.0001C6.06272 11.639 6.10055 11.2791 6.17366 10.9255" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.9258 6.17562C11.2793 6.10199 11.6393 6.06415 12.0003 6.06267" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 6.06274C15.2789 6.0632 17.9369 8.72117 17.9373 12.0001" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 8L10.583 10.583" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default DashboardIcon