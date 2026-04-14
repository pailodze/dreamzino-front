"use client";

import { FC, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import ActiveBonus from "@/shared/components/Active Bonus/ActiveBonus";
import { userService } from "@/shared/services/user.service";
import { IActiveBonus } from "@/shared/types/interfaces/active-bonus.interface";
import UserIcon from "@/shared/components/Icons/UserIcon";
import { logOut } from "@/shared/actions/auth.actions";

interface ProfileUser {
	username: string;
	id: string;
	avatarUrl: string;
	levelLabel?: string;
}

interface ProfileProps {
	user: ProfileUser;
	totalBalance: number;
	currency?: string;
	onDepositClick?: () => void;
	onWithdrawClick?: () => void;
	onTransactionClick?: () => void;
	onBetHistoryClick?: () => void;
	onNotificationClick?: () => void;
	onVipClubClick?: () => void;
	onLogoutClick?: () => void;
	onClose?: () => void;
}

const Profile: FC<ProfileProps> = ({
	user,
	totalBalance,
	currency = "USD",
	onDepositClick,
	onWithdrawClick,
	onTransactionClick,
	onBetHistoryClick,
	onNotificationClick,
	onVipClubClick,	
	onClose,
}) => {
	const { open } = useDialog();
	const [activeBonus, setActiveBonus] = useState<IActiveBonus | null>(null);

	const levelRingFillPercent = 67;

	const handleDepositClick = () => {
		open(DialogsEnum.DepositDialog, {});
		if (onDepositClick) {
			onDepositClick();
		}
		if (onClose) {
			onClose();
		}
	};

	const handleWithdrawClick = () => {
		open(DialogsEnum.WithdrawDialog, {});
		if (onWithdrawClick) {
			onWithdrawClick();
		}
		if (onClose) {
			onClose();
		}
	};

	useEffect(() => {
		const loadActiveBonus = async () => {
			try {
				const response = await userService.getActiveBonuses();
				const bonus = response.data?.[0] ?? null;
				setActiveBonus(bonus);
			} catch (error) {
				console.error("[Profile] failed to load active bonus", error);
			}
		};

		loadActiveBonus();
	}, []);

	const onLogoutClick = async () => {
		onClose?.()
		await logOut()
	}

	return (
		<div className="flex h-full w-full flex-col gap-[8px] rounded-[24px] p-2 text-white">
			{/* Main card with avatar, info and actions */}
			<div className="mt-2 flex flex-col rounded-[12px] bg-[#ffffff1a] px-4 py-5 border border-[#ffffff1a]">
				{/* Card header: back/close + notification */}
				<div className="mb-3 flex items-center justify-between">
					<button
						type="button"
						onClick={onClose}
						className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ffffff1a] text-white/80 hover:bg-[#ffffff26]"
					>
						<svg
							x="0"
							y="0"
							viewBox="0 0 24 24"
							className="h-5 w-5"
							aria-hidden="true"
						>
							<path
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M15 18L9 12L15 6"
							/>
						</svg>
					</button>
					<button
						type="button"
						onClick={onNotificationClick}
						className="relative flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ffffff1a] text-white/80 hover:bg-[#ffffff26]"
					>
						<Image
							src="/images/Notify.webp"
							alt="Notifications"
							width={20}
							height={20}
							className="h-5 w-5 object-contain"
						/>
						<span className="absolute -top-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#FDD835] text-[9px] font-semibold text-black">
							3
						</span>
					</button>
				</div>
				{/* Avatar */}
				<div className="flex justify-center">
					<div className="relative h-20 w-20">
						<div
							className="absolute inset-0 rounded-full"
							style={{
								background: `conic-gradient(from 180deg, #FDD835 ${levelRingFillPercent}%, #222 0deg)`
							}}
						/>
						<div className="absolute inset-[3px] rounded-full flex items-center justify-center">
							<div className="h-full w-full rounded-full bg-gradient-to-br from-[#1f1f1f] to-[#0d0d0d] border border-white/5 overflow-hidden">
								<Image
									src={user.avatarUrl}
									alt={user.username}
									fill
									className="object-cover"
								/>
							</div>
						</div>
						{user.levelLabel && (
							<div className="absolute -bottom-1 right-0 flex items-center gap-1 rounded-full bg-[#ffffff1a] px-2 py-0.5 text-[10px] font-semibold">
								<span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#FDD835] text-[9px] text-black">
									{user.levelLabel}
								</span>
								<span className="text-white/80">LVL</span>
							</div>
						)}
					</div>
				</div>

				{/* Username + Balance */}
				<div className="mt-3 flex flex-col items-center gap-1 text-center">
					<Link
						href="/profile"
						onClick={onClose}
						className="flex items-center gap-1 text-base font-semibold"
					>
						<span>{user.username}</span>
						<span className="text-white/60">›</span>
					</Link>
					<div className=" flex items-center gap-2 text-lg font-bold">
						<Image
							src="/images/coin.svg"
							alt="Coin"
							width={24}
							height={24}
							className="h-5 w-5 object-contain"
						/>
						<span>
							{currency === "USD" ? "$" : currency}
							{totalBalance.toFixed(2)}
						</span>
					</div>
				</div>

				{/* Deposit / Withdraw buttons */}
				<div className="mt-3 grid grid-cols-2 gap-3">
					<button
						type="button"
						className="flex h-12 flex-row items-center justify-center gap-2 rounded-[12px] bg-primary text-[14px] font-semibold text-black shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
						onClick={handleDepositClick}
					>
						<span className="h-5 w-5">
							<Image
								src="/images/Deposit.svg"
								alt="Deposit"
								width={20}
								height={20}
								className="h-5 w-5 object-contain"
							/>
						</span>
						<span>Deposit</span>
					</button>
					<button
						type="button"
						className="flex h-12 flex-row items-center justify-center gap-2 rounded-[12px] bg-[#ffffff1a] text-[14px] font-semibold text-white/90"
						onClick={handleWithdrawClick}
					>
						<span className="h-5 w-5">
							<Image
								src="/images/Withdr.svg"
								alt="Withdraw"
								width={20}
								height={20}
								className="h-5 w-5 object-contain"
							/>
						</span>
						<span>Withdraw</span>
					</button>
				</div>
			</div>

			{/* Vertical menu items */}
			<div className="mt-4 flex flex-col gap-2">
				<Link
					href="/profile/dashboard"
					onClick={onClose}
					className="flex items-center gap-3 rounded-[8px] bg-[#ffffff1a] px-4 py-3 text-sm font-medium hover:bg-[#ffffff26]"
				>
					<span className="flex h-6 w-6 items-center justify-center text-white/80">
						<UserIcon />
					</span>
					<span>Profile</span>
				</Link>
				<Link
					href="/profile/transactions"
					onClick={onClose}
					className="flex items-center gap-3 rounded-[8px] bg-[#ffffff1a] px-4 py-3 text-sm font-medium hover:bg-[#ffffff26]"
				>
					<span className="h-6 w-6">
						<Image
							src="/images/transa.svg"
							alt="Transaction"
							width={24}
							height={24}
							className="h-6 w-6 object-contain"
						/>
					</span>
					<span>Transaction</span>
				</Link>
				<Link
					href="/profile/bet-history"
					onClick={onClose}
					className="flex items-center gap-3 rounded-[8px] bg-[#ffffff1a] px-4 py-3 text-sm font-medium hover:bg-[#ffffff26]"
				>
					<span className="h-6 w-6">
						<Image
							src="/images/clock-hour-4.svg"
							alt="Bet history"
							width={24}
							height={24}
							className="h-6 w-6 object-contain"
						/>
					</span>
					<span>Bet History</span>
				</Link>

				<Link
					href="/vip-club"
					onClick={onClose}
					className="flex items-center gap-3 rounded-[8px] bg-[#ffffff1a] px-4 py-3 text-sm font-medium hover:bg-[#ffffff26]"
				>
					<span className="h-6 w-6">
						<Image
							src="/images/VIP.webp"
							alt="VIP Club"
							width={24}
							height={24}
							className="h-6 w-6 object-contain"
						/>
					</span>
					<span>Vip Club</span>
				</Link>
			</div>

			{/* Active Bonus (optional, can be shown below menu later) */}
			{/* <div className="mt-2">
				<ActiveBonus bonus={activeBonus} />
			</div> */}

			{/* Logout */}
			<div onClick={onLogoutClick}
				className="mt-3 flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#ff00001a] text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
			>
				<span className="h-5 w-5">
					<Image
						src="/images/exit.svg"
						alt="Log Out"
						width={20}
						height={20}
						className="h-5 w-5 object-contain"
					/>
				</span>
				<span className="text-[#FF0000]">Log Out</span>
			</div>
		</div>
	);
};

export default Profile;
