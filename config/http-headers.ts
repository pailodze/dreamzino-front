export const HTTP_HEADERS = {
  WafBypass: "X-WAF-Bypass",
  RealIpSource: "X-IP-Address-Real-IP-X",
  RealCountrySource: "X-IP-Country-Real-IP-X",
  RealUserAgentSource: "X-IP-User-Agent-Real-IP-X",
  RealIp: "real-ip",
  RealCountry: "real-country",
  RealUserAgent: "real-user-agent",
  Pathname: "x-pathname",
} as const;
