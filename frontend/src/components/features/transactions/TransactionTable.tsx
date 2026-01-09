"use client";

import { useState, useRef, useEffect } from "react";
import { Transaction } from "@/lib/api";

interface TransactionTableProps {
    transactions: Transaction[];
    onEdit?: (transaction: Transaction) => void;
    onDelete?: (id: string) => void;
}

export function TransactionTable({ transactions, onEdit, onDelete }: TransactionTableProps) {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };

        if (openMenu) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openMenu]);

    const handleMenuClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (openMenu === id) {
            setOpenMenu(null);
            return;
        }

        const button = e.currentTarget as HTMLElement;
        const rect = button.getBoundingClientRect();

        // Position menu below the button, aligned to the right
        setMenuPosition({
            top: rect.bottom + 8,
            left: rect.right - 144, // 144px is the menu width (w-36 = 9rem = 144px)
        });
        setOpenMenu(id);
    };

    if (transactions.length === 0) {
        return (
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft p-12 text-center">
                <span className="material-symbols-outlined text-4xl text-zinc-300 dark:text-zinc-600 mb-3">receipt_long</span>
                <p className="text-zinc-500 dark:text-zinc-400">No transactions yet</p>
                <p className="text-sm text-zinc-400 dark:text-zinc-500">Add your first transaction to get started</p>
            </div>
        );
    }

    return (
        <>
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50">
                                <th className="py-3 px-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="py-3 px-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                    Description
                                </th>
                                <th className="py-3 px-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="py-3 px-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                    Wallet
                                </th>
                                <th className="py-3 px-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-right">
                                    Amount
                                </th>
                                <th className="py-3 px-4 w-12"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                            {transactions.map((t) => (
                                <tr
                                    key={t.id}
                                    className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors group"
                                >
                                    <td className="py-4 px-6 text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                                        {formatDate(t.transaction_date)}
                                    </td>
                                    <td className="py-4 px-6 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        {t.description || 'No description'}
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${t.type === "INCOME"
                                                    ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20"
                                                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                                                }`}
                                        >
                                            {t.category_name || 'Uncategorized'}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-zinc-500 dark:text-zinc-400">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[16px] text-zinc-400">
                                                credit_card
                                            </span>
                                            {t.wallet_name || 'No wallet'}
                                        </div>
                                    </td>
                                    <td
                                        className={`py-4 px-6 text-sm font-bold text-right ${t.type === "INCOME"
                                                ? "text-emerald-600 dark:text-emerald-400"
                                                : "text-zinc-900 dark:text-zinc-100"
                                            }`}
                                    >
                                        {t.type === "EXPENSE" ? "-" : "+"}
                                        ${t.amount.toLocaleString()}
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <button
                                            onClick={(e) => handleMenuClick(e, t.id)}
                                            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">
                                                more_vert
                                            </span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Dropdown Menu - Portal outside the table */}
            {openMenu && menuPosition && (
                <div
                    ref={menuRef}
                    className="fixed w-36 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 shadow-lg z-50 py-1"
                    style={{
                        top: menuPosition.top,
                        left: menuPosition.left,
                    }}
                >
                    <button
                        onClick={() => {
                            const tx = transactions.find(t => t.id === openMenu);
                            if (tx) {
                                setOpenMenu(null);
                                onEdit?.(tx);
                            }
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                        Edit
                    </button>
                    <button
                        onClick={() => {
                            setOpenMenu(null);
                            onDelete?.(openMenu);
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                        Delete
                    </button>
                </div>
            )}
        </>
    );
}
