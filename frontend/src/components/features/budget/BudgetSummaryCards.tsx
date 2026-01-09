"use client";

interface BudgetSummaryCardsProps {
    totalBudget: number;
    totalSpent: number;
    totalRemaining: number;
}

export function BudgetSummaryCards({ totalBudget, totalSpent, totalRemaining }: BudgetSummaryCardsProps) {
    const percentUsed = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
    const percentRemaining = 100 - percentUsed;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Total Budget
                </p>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                        ${totalBudget.toLocaleString()}
                    </h2>
                </div>
                <div className="mt-4 h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full">
                    <div
                        className="h-full bg-zinc-300 dark:bg-zinc-600 rounded-full"
                        style={{ width: "100%" }}
                    />
                </div>
            </div>
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Total Spent
                </p>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                        ${totalSpent.toLocaleString()}
                    </h2>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {percentUsed}% used
                    </span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full">
                    <div
                        className={`h-full rounded-full transition-all ${percentUsed > 100 ? 'bg-rose-500' : 'bg-primary'}`}
                        style={{ width: `${Math.min(percentUsed, 100)}%` }}
                    />
                </div>
            </div>
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Remaining
                </p>
                <div className="flex items-baseline gap-2">
                    <h2 className={`text-3xl font-bold tracking-tight ${totalRemaining < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                        {totalRemaining < 0 ? '-' : ''}${Math.abs(totalRemaining).toLocaleString()}
                    </h2>
                </div>
                <div className="mt-4 h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full">
                    <div
                        className={`h-full rounded-full transition-all ${totalRemaining < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        style={{ width: `${Math.max(0, percentRemaining)}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
