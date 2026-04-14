import { API_CONFIG } from "@/config/config";

export const getCookieName = (name: string) => {
  const isStaging = API_CONFIG.isStaging;
  return isStaging ? "staging_" + name : name;
};
