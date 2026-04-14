import { API_CONFIG } from "@/config/config";
import {
  IData,
  IPaginatedData,
} from "@/shared/api/types/interfaces/data.interface";
import { getCookie } from "cookies-next/client";
import { getCookieName } from "@/shared/utils/get-cookie-name/get-cookie-name";

interface FetchOptions extends RequestInit {
}

// Public endpoints where we skip the Authorization header to allow shared caching
const PUBLIC_PATTERNS: RegExp[] = [
  /^games(\?|$)/,
  /^games\/random$/,
  /^game-categories/,
  /^frequently-asked-question/,
  /^seo-metadata/,
  /^promotions/,
  /^static-pages/,
  /^tournaments/,
  /^tags(\?|$)/,
  /^dictionary\//,
  /^bonuses(\?|$)/,
  /^latest-bets/,
  /^levels(\?|$)/,
  /^randomizer/,
];

const isPublicEndpoint = (url: string): boolean =>
  PUBLIC_PATTERNS.some((pattern) => pattern.test(url));

export const baseFetch = async <T, P extends boolean = false>(
  url: string,
  data?: FetchOptions,
  isFormData = false,
): Promise<P extends true ? IPaginatedData<T> : IData<T>> => {
  let accessToken;
  let userIp;
  let userCountry;
  let userAgent;
  const cookieName = getCookieName("accessToken");

  if (typeof window === "undefined") {
    const { cookies } = await import("next/headers");
    const { headers: nextHeaders } = await import("next/headers");
    const cookieStore = await cookies();
    const headersStore = await nextHeaders();

    accessToken = cookieStore.get(cookieName)?.value;
    userIp = headersStore.get("real-ip");
    userCountry = headersStore.get("real-country");
    userAgent = headersStore.get("real-user-agent");
  } else {
    accessToken = getCookie(cookieName);
    userCountry = getCookie("user_country") as string | undefined;
  }


  const isPublic = isPublicEndpoint(url);

  const headers: Record<string, string> = {
    ...(data?.headers ?? {}),
  };

  if (typeof window === "undefined" && process.env.WAF_BYPASS_SECRET) {
    headers["X-WAF-Bypass"] = process.env.WAF_BYPASS_SECRET;
  }

  if (!isFormData) {
    Object.assign(headers, {
      "Content-Type": "application/json",
    })
  }

  // Skip Authorization header for public endpoints to allow shared caching
  // Exception: /games endpoints always need auth for user-specific data (hasFavorited, etc.)
  const isGamesEndpoint = url.startsWith('games');
  if (accessToken && (!isPublic || isGamesEndpoint)) {
    Object.assign(headers, {
      Authorization: `Bearer ${accessToken}`,
    });
  }

  if (userIp) {
    Object.assign(headers, {
      "X-IP-Address-Real-IP-X": userIp,
    });
  }

  if (userCountry) {
    Object.assign(headers, {
      "X-IP-Country-Real-IP-X": userCountry,
    });
  }

  if (userAgent) {
    Object.assign(headers, {
      "X-IP-User-Agent-Real-IP-X": userAgent,
    });
  }

  const fetchOptions = {
    ...data,
    headers,
  };

  const res = await fetch(`${API_CONFIG.apiUrl}/${url}`, fetchOptions);

  // if (res.status === 401 && accessToken) {
  //   return redirect("/logout");
  // }

  let body = {};

  // Check if response has content before attempting to parse JSON
  const contentType = res.headers.get("content-type");
  const contentLength = res.headers.get("content-length");

  if (
    contentType?.includes("application/json") &&
    contentLength !== "0" &&
    res.status !== 204
  ) {
    try {
      body = await res.json();

      // Decode encoded responses (e: true means encoded, d: base64 data)
      const isEncodedResponse = body && typeof body === 'object' && 'e' in body && 'd' in body;
      if (isEncodedResponse) {
        const encoded = (body as { d: string }).d;
        const decoded = atob(encoded);
        body = JSON.parse(decoded);
      }
    } catch (e) {
      console.error("JSON parse error:", e);
    }
  } else {
    res.body?.cancel();
  }

  return {
    ok: res.ok,
    ...body,
  } as P extends true ? IPaginatedData<T> : IData<T>;
};
