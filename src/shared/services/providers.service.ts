import { baseFetch } from "@/shared/api/base/base-fetch";
import { IProvider } from "@/shared/types/interfaces/provider.interface";
import { hasUtmParams } from "@/shared/utils/utm.utils";
import queryString from "query-string";

class ProvidersService {
  public async getProviders(gameCategorySlugs?: string[], platformSupport?: 'DESKTOP_SUPPORT' | 'MOBILE_SUPPORT', hasUtm?: boolean) {
    // Use provided hasUtm or fall back to client-side check
    const hasUtmValue = hasUtm ?? hasUtmParams();
    const params = queryString.stringify(
      { gameCategorySlug: gameCategorySlugs, platformSupport, hasUtm: hasUtmValue || undefined },
      { skipEmptyString: true, skipNull: true, arrayFormat: 'none' }
    );
    const url = params ? `game-providers?${params}` : 'game-providers';
    return await baseFetch<IProvider[]>(url, { cache: 'no-store' });
  }

  public async getProviderBySlug(slug: string, hasUtm?: boolean) {
    const hasUtmValue = hasUtm ?? hasUtmParams();
    const url = hasUtmValue ? `game-providers/${slug}?hasUtm=true` : `game-providers/${slug}`;
    return await baseFetch<IProvider>(url);
  }
}

export const providersService = new ProvidersService();
