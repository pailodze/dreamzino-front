import type { INetwork } from "../types/crypto";

export const MOCK_NETWORKS: INetwork[] = [
  { id: "btc-mainnet", name: "Bitcoin", cryptoSlug: "bitcoin", feeAmount: 0.0001, minWithdrawAmount: 0.0005, depositAddress: "bc1qw4nqv0xx4kkp4xjz5lzgx6e7d6z5l5xy7ljzsj" },
  { id: "btc-lightning", name: "Lightning", cryptoSlug: "bitcoin", feeAmount: 0, minWithdrawAmount: 0.00001, depositAddress: "lnbc1qw508d6qejxtdg4y5r3zarvary0c5xw7k" },
  { id: "eth-erc20", name: "ERC-20", cryptoSlug: "ethereum", feeAmount: 0.001, minWithdrawAmount: 0.005, depositAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18" },
  { id: "eth-bsc", name: "BSC (BEP-20)", cryptoSlug: "ethereum", feeAmount: 0.0005, minWithdrawAmount: 0.002, depositAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18" },
  { id: "usdt-trc20", name: "TRC-20", cryptoSlug: "tether", feeAmount: 1, minWithdrawAmount: 10, depositAddress: "TJYs5RqHLm1buFo3SpE8EbNFBJJfaxTg5N" },
  { id: "usdt-erc20", name: "ERC-20", cryptoSlug: "tether", feeAmount: 5, minWithdrawAmount: 20, depositAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18" },
  { id: "sol-mainnet", name: "Solana", cryptoSlug: "solana", feeAmount: 0.01, minWithdrawAmount: 0.1, depositAddress: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM" },
  { id: "xrp-mainnet", name: "XRP Ledger", cryptoSlug: "ripple", feeAmount: 0.1, minWithdrawAmount: 20, depositAddress: "rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh", depositTag: "123456" },
];

export const getNetworksForCrypto = (cryptoSlug: string): INetwork[] =>
  MOCK_NETWORKS.filter((n) => n.cryptoSlug === cryptoSlug);
