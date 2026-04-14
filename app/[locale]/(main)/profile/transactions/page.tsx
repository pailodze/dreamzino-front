import Transactions from "@/shared/components/Transactions/Transactions";
import { transactionsService } from "@/shared/services/transactions.service";
import { fiatWithdrawService } from "@/shared/services/fiat-withdraw.service";
import { fiatDepositService } from "@/shared/services/fiat-deposit.service";
import { getDateFromBasedOnDay } from "@/app/[locale]/(main)/profile/utils/get-date-from-based-on-day";
import { getTransactionFilterItems } from "@/app/[locale]/(main)/profile/transactions/utils/get-transaction-filter-items";
import { TransactionTypeEnum } from "@/shared/types/enums/transaction-type.enum";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import { ITransaction } from "@/shared/types/interfaces/transaction.interface";

interface SearchParams {
	days?: number;
	transactionType?: string;
	transactionStatus?: string;
	cryptoCurrencyId?: string | number;
	size?: string | number;
}

interface Props {
	searchParams?: Promise<SearchParams>;
}

function mapFiatWithdrawStatus(status: string): TransactionStatusEnum {
	switch (status?.toUpperCase()) {
		case "PENDING": return TransactionStatusEnum.Pending;
		case "PROCESSING": return TransactionStatusEnum.Processing;
		case "SUCCESS": return TransactionStatusEnum.Confirmed;
		case "FAILED": return TransactionStatusEnum.Declined;
		case "DECLINED": return TransactionStatusEnum.Declined;
		default: return TransactionStatusEnum.Pending;
	}
}

function mapFiatDepositStatus(status: string): TransactionStatusEnum {
	switch (status?.toUpperCase()) {
		case "SUCCESS": return TransactionStatusEnum.Confirmed;
		case "PENDING_3DS":
		case "INITIATED": return TransactionStatusEnum.Processing;
		case "FAILED":
		case "REJECTED": return TransactionStatusEnum.Declined;
		case "REFUNDED": return TransactionStatusEnum.Cancelled;
		case "REVERSED": return TransactionStatusEnum.Cancelled;
		case "CHARGEBACKED": return TransactionStatusEnum.Declined;
		default: return TransactionStatusEnum.Pending;
	}
}

export default async function ProfileTransactionsPage({ searchParams }: Props) {
	const {
		days,
		transactionType,
		transactionStatus,
		cryptoCurrencyId,
		size,
	} = await searchParams ?? {};

	const dateFrom = getDateFromBasedOnDay(days || 1);

	const shouldFetchFiatWithdrawals = (!transactionType || transactionType === TransactionTypeEnum.Withdrawal) && !cryptoCurrencyId;
	const shouldFetchFiatDeposits = (!transactionType || transactionType === TransactionTypeEnum.Deposit) && !cryptoCurrencyId;

	const [transactions, filterItems, fiatWithdrawRes, fiatDepositRes] = await Promise.all([
		transactionsService.getTransactions({
			dateFrom,
			transactionType,
			transactionStatus,
			cryptoCurrencyId: cryptoCurrencyId ? String(cryptoCurrencyId) : "",
			size: Number(size ?? 5),
		}),
		getTransactionFilterItems(),
		shouldFetchFiatWithdrawals
			? fiatWithdrawService.getWithdrawals()
			: Promise.resolve({ ok: true, data: [] as never[] }),
		shouldFetchFiatDeposits
			? fiatDepositService.getDepositHistory()
			: Promise.resolve({ ok: true, data: [] as never[] }),
	]);

	const cryptoTransactions = transactions.data ?? [];

	const fiatWithdrawals: ITransaction[] = (fiatWithdrawRes.data ?? [])
		.filter(fw => {
			if (transactionStatus && mapFiatWithdrawStatus(fw.status) !== transactionStatus) return false;
			if (dateFrom && new Date(fw.createdAt) < new Date(dateFrom)) return false;
			return true;
		})
		.map(fw => {
			const cur = fw.currency || "USD";
			return {
				id: fw.id + 10_000_000,
				createdAt: fw.createdAt,
				cryptoCurrency: { id: 0, name: cur, shortName: cur, digitsInfo: "1.2-2" },
				transactionType: TransactionTypeEnum.Withdrawal,
				transactionStatus: mapFiatWithdrawStatus(fw.status),
				amount: fw.amount,
				orderId: `FIAT-W-${fw.id}`,
				usdEquivalent: fw.amount,
			};
		});

	const fiatDeposits: ITransaction[] = (fiatDepositRes.data ?? [])
		.filter(fd => {
			if (transactionStatus && mapFiatDepositStatus(fd.status) !== transactionStatus) return false;
			if (dateFrom && new Date(fd.createdAt) < new Date(dateFrom)) return false;
			return true;
		})
		.map(fd => {
			const cur = fd.currency || "USD";
			return {
				id: fd.id + 20_000_000,
				createdAt: fd.createdAt,
				cryptoCurrency: { id: 0, name: cur, shortName: cur, digitsInfo: "1.2-2" },
				transactionType: TransactionTypeEnum.Deposit,
				transactionStatus: mapFiatDepositStatus(fd.status),
				amount: fd.amount,
				orderId: `FIAT-D-${fd.id}`,
				usdEquivalent: fd.amount,
			};
		});

	const allTransactions = [...cryptoTransactions, ...fiatWithdrawals, ...fiatDeposits]
		.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

	return (
		<Transactions transactions={allTransactions} filterItems={filterItems} />
	);
}
