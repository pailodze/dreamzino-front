export const COSMIC_ANIMATIONS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:wght@200;300;400;500;600;700;800;900&display=swap');
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes modalPop { 0%{transform:scale(0.7) translateY(50px);opacity:0} 100%{transform:scale(1) translateY(0);opacity:1} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes slideDown { from{transform:translateY(-16px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes pulseRing { 0%{transform:scale(1);opacity:0.4} 50%{transform:scale(1.15);opacity:0} 100%{transform:scale(1);opacity:0} }
  @keyframes prizeOverlayIn { 0%{opacity:0} 100%{opacity:1} }
  @keyframes prizeOverlayOut { 0%{opacity:1} 100%{opacity:0} }
  @keyframes prizeCardIn { 0%{transform:scale(0.3) rotateX(40deg);opacity:0;filter:blur(10px)} 50%{transform:scale(1.08) rotateX(-2deg);opacity:1;filter:blur(0)} 70%{transform:scale(0.97) rotateX(1deg);opacity:1} 100%{transform:scale(1) rotateX(0deg);opacity:1} }
  @keyframes prizeShine { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes prizePulse { 0%,100%{box-shadow:0 0 40px rgba(0,230,118,0.2), 0 0 80px rgba(0,230,118,0.08)} 50%{box-shadow:0 0 60px rgba(0,230,118,0.35), 0 0 120px rgba(0,230,118,0.15)} }
  @keyframes prizeStarBurst { 0%{transform:scale(0) rotate(0deg);opacity:0} 40%{transform:scale(1.2) rotate(180deg);opacity:0.6} 100%{transform:scale(2) rotate(360deg);opacity:0} }
  @keyframes prizeRing { 0%{transform:translate(-50%,-50%) scale(0.2);opacity:0.8;border-width:6px} 100%{transform:translate(-50%,-50%) scale(2.5);opacity:0;border-width:1px} }
  @keyframes prizeFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  @keyframes prizeTextPop { 0%{transform:scale(0) translateY(20px);opacity:0} 100%{transform:scale(1) translateY(0);opacity:1} }
  @keyframes prizeGlowLine { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
  @keyframes dotPulse { 0%,100%{opacity:0.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }
  @keyframes pulse { 0%,100%{transform:translateY(-50%) scale(1);opacity:0.4} 50%{transform:translateY(-50%) scale(1.5);opacity:0} }
  @keyframes rewardFloat { 0%{transform:translate(-50%,-50%) scale(0.5);opacity:0} 15%{transform:translate(-50%,-80%) scale(1.2);opacity:1} 60%{transform:translate(-50%,-180%) scale(1);opacity:1} 100%{transform:translate(-50%,-260%) scale(0.8);opacity:0} }
  @keyframes completionFlash { 0%{opacity:1} 100%{opacity:0} }
  @keyframes pointerBounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-12px)} }
  @keyframes tlSlideIn { 0%{transform:translateX(-12px);opacity:0} 100%{transform:translateX(0);opacity:1} }
  @keyframes tlLineGrow { 0%{transform:scaleY(0)} 100%{transform:scaleY(1)} }
  @keyframes tlBeepGold { 0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 6px rgba(255,210,50,0.2), 0 0 12px rgba(255,210,50,0.08)} 50%{transform:translateY(-50%) scale(1.12);box-shadow:0 0 12px rgba(255,210,50,0.5), 0 0 24px rgba(255,210,50,0.2)} }
  @keyframes ctaShine { 0%{left:-100%} 100%{left:200%} }
  .hideScroll::-webkit-scrollbar{width:0} .hideScroll{scrollbar-width:none}
  [data-layout="footer"]{display:none!important}
  [data-layout="mobile-navbar"]{display:none!important}
  @media(min-width:769px){
    .mobileOnly{display:none!important}
    .desktopOnly{display:flex!important}
  }
  @media(max-width:768px){
    .desktopOnly{display:none!important}
    .mobileOnly{display:flex!important}
  }
`;
