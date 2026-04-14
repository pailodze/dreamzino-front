import { baseFetch } from '@/shared/api/base/base-fetch';
import {IStaticPage} from "@/shared/types/interfaces/static-pages.interface";

class StaticPagesService {
  public async getStaticPage(slug: string, locale: string) {
    return await baseFetch<IStaticPage>(`static-pages/${slug}`, {
      headers: {
        Locale: locale,
      },
    });
  }
}


export const staticPagesService = new StaticPagesService();
