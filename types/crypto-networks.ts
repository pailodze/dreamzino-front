export interface ICryptoNetworks {
    name: string;
    title: string;
    address: string;
    feeAmount: number;
    minWithdrawalAmount: number;
    usdEquivalent: number;
    tag?: string;
}