import { baseFetch } from '@/lib/base-fetch';
import {IStaticPage} from "@/types/static-pages";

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
