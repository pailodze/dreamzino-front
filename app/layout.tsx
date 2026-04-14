import {ReactNode} from 'react';

export const dynamic = 'force-dynamic';

type Props = {
  children: ReactNode;
};

export default function RootLayout({children}: Props) {
  return children;
}
