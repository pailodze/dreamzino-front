import { baseFetch } from '@/shared/api/base/base-fetch';
import {ISeoMetadata} from "@/shared/types/interfaces/seo-metadata.interface";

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
