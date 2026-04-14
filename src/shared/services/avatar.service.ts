import { baseFetch } from "@/shared/api/base/base-fetch";
import { IFile } from "@/shared/types/interfaces/file.interface";

class AvatarService {
  public async getAvatars() {
    return await baseFetch<IFile[]>("avatars");
  }
}

export const avatarService = new AvatarService();
