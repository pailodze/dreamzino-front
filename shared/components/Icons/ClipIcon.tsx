import React, { FC } from 'react'
import { IIconProps } from './types/interfaces/icon-props.interface'

const ClipIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M10 5.33367L7.86269 7.471C7.20202 8.13167 7.20202 9.20233 7.86269 9.863V9.863C8.52336 10.5237 9.59402 10.5237 10.2547 9.863L13.1467 6.971C14.284 5.83367 14.284 3.99033 13.1467 2.853V2.853C12.0094 1.71567 10.166 1.71567 9.02869 2.853L2.85202 9.02967C1.71469 10.167 1.71469 12.0103 2.85202 13.1477V13.1477C3.98936 14.285 5.83269 14.285 6.97002 13.1477L8.05802 12.0597" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default ClipIcon