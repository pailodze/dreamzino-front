export interface ITicketStatus {
    amountPerTicket: number;
    maxTickets: number;
    currentTickets: number;
    expiresAt: string | null;
    lastSpinDate: string | null;
    hasSpunToday: boolean;
    totalWageredInPeriod: number;
}