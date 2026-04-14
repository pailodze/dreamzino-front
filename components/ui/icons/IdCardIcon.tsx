import React, { FC } from 'react'
import { IIconProps } from './types/interfaces/icon-props.interface'

const IdCardIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M10.091 7.65901C10.9697 8.53769 10.9697 9.96231 10.091 10.841C9.21231 11.7197 7.78769 11.7197 6.90901 10.841C6.03033 9.96231 6.03033 8.53769 6.90901 7.65901C7.78769 6.78033 9.21231 6.78033 10.091 7.65901" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path fillRule="evenodd" clipRule="evenodd" d="M2 18V5.041C2 3.914 2.914 3 4.041 3H20C21.105 3 22 3.895 22 5V18C22 19.105 21.105 20 20 20H4C2.895 20 2 19.105 2 18Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 9H19" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.4 13H15" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.0953 16C11.9203 15.561 11.6503 15.167 11.3033 14.846V14.846C10.7163 14.302 9.94627 14 9.14627 14H7.85427C7.05427 14 6.28427 14.302 5.69727 14.846V14.846C5.35027 15.167 5.08027 15.561 4.90527 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default IdCardIcon