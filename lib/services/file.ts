import { baseFetch } from "@/lib/base-fetch";
import { IFile } from "@/types/file";

class FileService {
  async uploadFile(file: Blob) {
    const formData = new FormData();
    formData.append("file", file);

    return await baseFetch<IFile>(
      "files",
      {
        method: "POST",
        body: formData,
      },
      true,
    );
  }

  async uploadPrivateFile(file: Blob) {
    const formData = new FormData();
    formData.append("file", file);

    return await baseFetch<IFile>(
      "user/files/private",
      {
        method: "POST",
        body: formData,
      },
      true,
    );
  }
}

export const fileService = new FileService();
