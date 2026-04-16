import {cookies} from "next/headers";
import {getCookieName} from "@/lib/get-cookie-name";
import {redirect} from "next/navigation";
import {reportService, ICampaignUser} from "@/lib/services/report";
import Image from "next/image";

const CAMPAIGN = "krzys";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatUsd(amount: number) {
  return `$${amount.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

export default async function CampaignReportPage() {
  const cookieStore = await cookies();
  const cookieName = getCookieName("accessToken");
  const hasToken = !!cookieStore.get(cookieName)?.value;

  if (!hasToken) {
    redirect("/");
  }

  let users: ICampaignUser[] = [];
  try {
    const res = await reportService.getCampaignUsers(CAMPAIGN);
    users = res.data || [];
  } catch {
    redirect("/");
  }

  const totalRegistered = users.length;
  const depositors = users.filter((u) => u.firstDepositAmount !== null);
  const totalDepositors = depositors.length;
  const totalVolume = depositors.reduce((sum, u) => sum + (u.firstDepositAmount || 0), 0);

  return (
    <div className="min-h-screen bg-background font-gilroy text-white">
      {/* Header */}
      <header className="bg-elevation px-4 py-4">
        <div className="mx-auto flex max-w-content items-center gap-3">
          <Image src="/logo.svg" alt="Logo" width={32} height={32} className="h-8 w-auto" />
          <div>
            <h1 className="text-xl font-bold uppercase leading-normal">Campaign Report</h1>
            <p className="text-sm font-medium text-text-secondary-text">
              utm_campaign = <span className="font-semibold text-primary">{CAMPAIGN}</span>
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-content px-4 py-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-elevation p-5 backdrop-blur-[100px]">
            <p className="text-sm font-medium text-text-secondary-text">Total Registered</p>
            <p className="mt-1 text-3xl font-bold">{totalRegistered}</p>
          </div>
          <div className="rounded-2xl bg-elevation p-5 backdrop-blur-[100px]">
            <p className="text-sm font-medium text-text-secondary-text">Total Depositors</p>
            <p className="mt-1 text-3xl font-bold text-greens">{totalDepositors}</p>
          </div>
          <div className="rounded-2xl bg-elevation p-5 backdrop-blur-[100px]">
            <p className="text-sm font-medium text-text-secondary-text">Total First Deposit Volume</p>
            <p className="mt-1 text-3xl font-bold text-greens">{formatUsd(totalVolume)}</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl bg-elevation backdrop-blur-[100px]">
          <table className="w-full text-left text-sm font-medium">
            <thead>
              <tr className="border-b border-white/10 text-icon-secondary">
                <th className="px-5 py-4 font-semibold">#</th>
                <th className="px-5 py-4 font-semibold">Username</th>
                <th className="px-5 py-4 font-semibold">Nickname</th>
                <th className="px-5 py-4 font-semibold">Email</th>
                <th className="px-5 py-4 font-semibold">Registered</th>
                <th className="px-5 py-4 font-semibold">First Deposit</th>
                <th className="px-5 py-4 font-semibold">Deposit Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr
                  key={user.userId}
                  className={`border-b border-white/5 transition-colors hover:bg-white/[0.04] ${i % 2 === 0 ? "bg-elevation-dark/50" : ""}`}
                >
                  <td className="px-5 py-3 text-icon-secondary">{i + 1}</td>
                  <td className="px-5 py-3 font-semibold text-pure-white">{user.username}</td>
                  <td className="px-5 py-3 text-text-secondary-text">{user.nickname || "—"}</td>
                  <td className="px-5 py-3 text-text-secondary-text">{user.email || "—"}</td>
                  <td className="px-5 py-3 text-text-secondary-text">{formatDate(user.registeredAt)}</td>
                  <td className="px-5 py-3">
                    {user.firstDepositAmount !== null ? (
                      <span className="font-semibold text-greens">
                        {formatUsd(user.firstDepositAmount)}
                        {user.firstDepositCurrency && (
                          <span className="ml-1 text-xs font-medium text-icon-secondary">({user.firstDepositCurrency})</span>
                        )}
                      </span>
                    ) : (
                      <span className="text-icon-secondary">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-text-secondary-text">
                    {user.firstDepositDate ? formatDate(user.firstDepositDate) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl bg-elevation py-20 backdrop-blur-[100px]">
            <svg className="h-16 w-16 text-icon-secondary" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            <p className="mt-4 text-lg font-bold text-pure-white">No Users Found</p>
            <p className="mt-1 text-sm text-text-secondary-text">
              No registrations found for campaign <span className="font-semibold text-primary">{CAMPAIGN}</span>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
