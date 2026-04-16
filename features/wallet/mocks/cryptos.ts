import type { ICrypto } from "../types/crypto";

export const MOCK_CRYPTOS: ICrypto[] = [
  { slug: "bitcoin", name: "Bitcoin", shortName: "BTC", iconUrl: "/icons/crypto/bitcoin.svg" },
  { slug: "ethereum", name: "Ethereum", shortName: "ETH", iconUrl: "/icons/crypto/ethereum.svg" },
  { slug: "tether", name: "Tether", shortName: "USDT", iconUrl: "/icons/crypto/tether.svg" },
  { slug: "solana", name: "Solana", shortName: "SOL", iconUrl: "/icons/crypto/solana.svg" },
  { slug: "ripple", name: "Ripple", shortName: "XRP", iconUrl: "/icons/crypto/ripple.svg" },
];
