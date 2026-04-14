import { baseFetch } from "@/lib/base-fetch";
import { ITag } from "@/types/tag";

class TagsService {
  public async getTags() {
    return await baseFetch<ITag[], true>("tags");
  }
}

export const tagsService = new TagsService();
