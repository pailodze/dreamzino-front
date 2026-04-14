import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function MobileGameLayout({ children }: Props) {
  return (
    <>
      <style>{`
        /* Hide footer on game play page */
        body:has(.game-play-page) footer {
          display: none !important;
        }
        /* Remove bottom padding for mobile navbar on game play page */
        body:has(.game-play-page) .pb-\\[70px\\] {
          padding-bottom: 0 !important;
        }
        /* Landscape fullscreen: hide everything except game, cover full viewport */
        body.game-landscape-fullscreen header,
        body.game-landscape-fullscreen nav {
          display: none !important;
        }
        body.game-landscape-fullscreen .game-play-page > div {
          top: 0 !important;
        }
      `}</style>
      <div className="game-play-page">
        {children}
      </div>
    </>
  );
}
