"use client";

import { type Budget } from "@/lib/api";

interface BudgetListProps {
    budgets: Budget[];
    onEdit?: (budget: Budget) => void;
    onDelete?: (id: string) => void;
}

export function BudgetList({ budgets, onEdit, onDelete }: BudgetListProps) {
    if (budgets.length === 0) {
        return (
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft p-12 text-center">
                <span className="material-symbols-outlined text-4xl text-zinc-300 dark:text-zinc-600 mb-3">savings</span>
                <p className="text-zinc-500 dark:text-zinc-400">No budgets yet</p>
                <p className="text-sm text-zinc-400 dark:text-zinc-500">Create your first budget to start tracking</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100">
                    Budget Categories
                </h3>
            </div>
            <div className="flex flex-col">
                {budgets.map((budget) => {
                    const spent = budget.spent_amount || 0;
                    const total = budget.amount_limit;
                    const remaining = total - spent;
                    const percentage = Math.min((spent / total) * 100, 100);
                    const isOver = spent > total;

                    return (
                        <div
                            key={budget.id}
                            className="p-6 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors group"
                        >
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="flex items-start gap-4 flex-1">
                                    <div
                                        className="size-12 rounded-xl flex items-center justify-center shrink-0"
                                        style={{ backgroundColor: budget.color_hex ? `${budget.color_hex}20` : '#f4f4f5' }}
                                    >
                                        <span
                                            className="material-symbols-outlined"
                                            style={{ color: budget.color_hex || '#71717a' }}
                                        >
                                            {budget.category_icon || 'payments'}
                                        </span>
                                    </div>
                                    <div className="flex-1 w-full">
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                {budget.category_name || 'General Budget'}
                                            </h4>
                                            <div className="text-right">
                                                <span className="font-bold text-zinc-900 dark:text-zinc-100">
                                                    ${spent.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                                                    {" "}/ ${total.toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="relative h-2.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className="absolute top-0 left-0 h-full rounded-full transition-all"
                                                style={{
                                                    width: `${percentage}%`,
                                                    backgroundColor: isOver ? '#f43f5e' : (budget.color_hex || '#137fec')
                                                }}
                                            />
                                        </div>
                                        <div className="flex justify-between items-center mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                                            <span className={`font-medium ${isOver ? 'text-rose-600 dark:text-rose-400' : ''}`}>
                                                {Math.round(percentage)}% spent
                                            </span>
                                            <span className={`font-medium ${isOver ? 'text-rose-600 dark:text-rose-400' : ''}`}>
                                                {isOver ? `-$${Math.abs(remaining).toLocaleString()} over` : `$${remaining.toLocaleString()} remaining`}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-end gap-1 sm:w-24 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => onEdit?.(budget)}
                                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-lg transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">edit</span>
                                    </button>
                                    <button
                                        onClick={() => onDelete?.(budget.id)}
                                        className="text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-lg transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
