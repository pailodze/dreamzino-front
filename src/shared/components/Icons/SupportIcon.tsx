import { FC } from "react";

interface Props {
  color?: string;
}

const SupportIcon: FC<Props> = ({ color = "#7D7D7D" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.07978 21.808C9.78778 21.808 11.9838 19.612 11.9838 16.904C11.9838 14.196 9.78878 12 7.07978 12C4.37078 12 2.17578 14.196 2.17578 16.904" stroke={color} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7.083 21.8133C6.345 21.8133 5.646 21.6503 5.018 21.3593L2 22.0003L2.631 18.9763C2.338 18.3463 2.174 17.6443 2.174 16.9043" stroke={color} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.557 12.0278C6.199 11.2068 6 10.3118 6 9.37281C6 5.35581 9.598 2.13281 14 2.13281C18.402 2.13281 22 5.35581 22 9.37281C22 11.7468 20.738 13.8368 18.801 15.1548C18.802 15.9108 18.8 16.9298 18.8 17.9998L15.661 16.4538C15.124 16.5568 14.569 16.6128 14 16.6128C13.293 16.6128 12.607 16.5288 11.953 16.3718" stroke={color} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default SupportIcon;
