import { baseFetch } from '@/lib/base-fetch';
import {ISeoMetadata} from "@/types/seo-metadata";

class SeoConfiguratorService {
  public async getMetadata(
    pathName: string,
    queryParams: { [key: string]: string },
    locale: string,
  ) {
    const params = new URLSearchParams(queryParams);
    return await baseFetch<ISeoMetadata>(
      `seo-metadata/${pathName}?${params.toString()}`,
      {
        headers: {
          Locale: locale,
        },
      },
    );
  }
}

export const seoConfiguratorService = new SeoConfiguratorService();
