import { Transaction } from "@/types/dashboard";

export function RecentTransactions({
    transactions,
}: {
    transactions: Transaction[];
}) {
    return (
        <div className="col-span-1 md:col-span-2 lg:col-span-12 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Recent Transactions</h3>
                <button className="text-sm text-primary font-medium hover:text-primary/80">
                    View all
                </button>
            </div>
            <div className="flex flex-col">
                {/* Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-zinc-100 dark:border-zinc-800 text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                    <div className="col-span-5">Description</div>
                    <div className="col-span-3">Category</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2 text-right">Amount</div>
                </div>
                {transactions.map((t) => (
                    <div
                        key={t.id}
                        className="flex flex-col md:grid md:grid-cols-12 gap-3 md:gap-4 py-4 border-b border-zinc-100 dark:border-zinc-800 items-start md:items-center hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors rounded-lg px-2 -mx-2 last:border-0"
                    >
                        <div className="col-span-5 flex items-center gap-4">
                            <div
                                className={`size-10 rounded-full ${t.iconBg} dark:bg-opacity-10 flex items-center justify-center ${t.iconColor} shrink-0`}
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    {t.icon}
                                </span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {t.description}
                                </p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 md:hidden">
                                    {t.category} • {t.date.split(",")[0]}
                                </p>
                            </div>
                        </div>
                        <div className="col-span-3 hidden md:block">
                            <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${t.type === "income"
                                    ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20"
                                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                                    }`}
                            >
                                {t.category}
                            </span>
                        </div>
                        <div className="col-span-2 hidden md:block text-sm text-zinc-500 dark:text-zinc-400">
                            {t.date}
                        </div>
                        <div className="col-span-2 text-right ml-auto md:ml-0">
                            <span
                                className={`text-sm font-bold ${t.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-900 dark:text-zinc-100"
                                    }`}
                            >
                                {t.type === "expense" ? "-" : "+"}
                                ${Math.abs(t.amount).toLocaleString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
