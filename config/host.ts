import type { IHostConfig } from "./types";

export const HOST_CONFIG: IHostConfig = {
  websiteHostname: process.env.NEXT_PUBLIC_WEBSITE_HOSTNAME ?? "",
};
