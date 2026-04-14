import { UTM_PARAM_KEYS } from "@/shared/providers/AffiliateDataProvider/constants/affiliate-keys";

/**
 * Checks if any UTM parameters exist in cookies (client-side only)
 * For server components, use hasUtmParamsFromCookieStore instead
 */
export function hasUtmParams(): boolean {
  if (typeof document !== "undefined") {
    for (const key of Object.values(UTM_PARAM_KEYS)) {
      if (key.cookieKey && document.cookie.includes(`${key.cookieKey}=`)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Checks if any UTM parameters exist in a cookie store (server-side)
 * @param cookieStore - The cookie store from next/headers cookies()
 */
export function hasUtmParamsFromCookieStore(cookieStore: { get: (name: string) => { value: string } | undefined }): boolean {
  for (const key of Object.values(UTM_PARAM_KEYS)) {
    if (key.cookieKey && cookieStore.get(key.cookieKey)?.value) {
      return true;
    }
  }
  return false;
}
