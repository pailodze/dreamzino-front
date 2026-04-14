import { baseFetch } from "@/shared/api/base/base-fetch";
import { ITag } from "@/shared/types/interfaces/tag.interface";

class TagsService {
  public async getTags() {
    return await baseFetch<ITag[], true>("tags");
  }
}

export const tagsService = new TagsService();
