import { baseFetch } from "@/shared/api/base/base-fetch";
import { IData } from "@/shared/api/types/interfaces/data.interface";
import { IGameCategory } from "@/shared/types/interfaces/game-category.interface";
import queryString from "query-string";
import { IShortCategory } from "@/shared/types/interfaces/short-category.interface";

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
