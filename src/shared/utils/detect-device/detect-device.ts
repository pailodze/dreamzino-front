export function detectDevice(userAgent: string) {
  const ua = userAgent.toLowerCase();

  const isTablet =
    /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch)))/i.test(
      ua,
    );
  const isMobile =
    /iphone|ipod|android.*mobile|blackberry|webos|opera mini|windows phone/i.test(
      ua,
    );

  return {
    isMobile,
    isTablet,
    isDesktop: !isMobile && !isTablet,
  };
}
