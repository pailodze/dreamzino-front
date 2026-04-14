import { baseFetch } from "@/lib/base-fetch";
import { IData } from "@/types/api";
import { IGameCategory } from "@/types/game-category";
import queryString from "query-string";
import { IShortCategory } from "@/types/short-category";

class CategoriesService {
  public async getCategories(
    parentSlug?: string,
    visibleInSidebar?: boolean
  ): Promise<IData<IGameCategory[]>> {
    const queryParams = queryString.stringify(
      {
        parentSlug,
        visibleInSidebar
      },
      {
        skipEmptyString: true,
        skipNull: true,
      },
    );

    return await baseFetch<IGameCategory[]>(
      `game-categories?${queryParams}`,
      {},
    );
  }

  public async getCategoryBySlug(slug: string) {
    return await baseFetch<IShortCategory>(`game-categories/${slug}`);
  }
}

export const categoriesService = new CategoriesService();
