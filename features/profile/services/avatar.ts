import { baseFetch } from "@/lib/base-fetch";
import { IFile } from "@/types/file";

class AvatarService {
  public async getAvatars() {
    return await baseFetch<IFile[]>("avatars");
  }
}

export const avatarService = new AvatarService();
