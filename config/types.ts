export interface IApiConfig {
  apiUrl: string;
  isStaging: boolean;
  websocketUrl: string;
  domain: string;
}

export interface IHostConfig {
  websiteHostname: string;
}

export interface ITelegramConfig {
  bot_id: number;
}

export interface IGoogleConfig {
  clientId: string;
}

export interface IFingerprintConfig {
  apiKey: string;
  region: "eu" | "us" | "ap";
}
