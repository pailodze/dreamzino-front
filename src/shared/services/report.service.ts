import {baseFetch} from "@/shared/api/base/base-fetch";

export interface ICampaignUser {
  userId: number;
  username: string;
  nickname: string | null;
  email: string | null;
  registeredAt: string;
  firstDepositAmount: number | null;
  firstDepositDate: string | null;
  firstDepositCurrency: string | null;
}

class ReportService {
  public async getCampaignUsers(campaign: string) {
    return await baseFetch<ICampaignUser[]>(`reports/campaign-users?campaign=${campaign}`);
  }
}

export const reportService = new ReportService();
