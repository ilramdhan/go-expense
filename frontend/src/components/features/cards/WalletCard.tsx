"use client";

import { type Wallet } from "@/lib/api";

interface WalletCardProps {
    wallet: Wallet;
    onEdit: () => void;
    onDelete: () => void;
}

export function WalletCard({ wallet, onEdit, onDelete }: WalletCardProps) {
    const walletType = wallet.wallet_type || wallet.type || 'BANK';

    const getCardStyles = () => {
        switch (walletType) {
            case "CREDIT_CARD":
            case "DEBIT_CARD":
                return {
                    container: "bg-zinc-900 relative overflow-hidden text-white",
                    pattern: (<div className="absolute top-0 right-0 w-32 h-32 bg-zinc-800 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>),
                    icon: "credit_card",
                };
            case "BANK":
                return {
                    container: "bg-primary relative overflow-hidden text-white",
                    pattern: (<div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl opacity-10 -ml-10 -mb-10"></div>),
                    icon: "account_balance",
                };
            case "CASH":
                return {
                    container: "bg-emerald-600 relative overflow-hidden text-white",
                    pattern: (<div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-50 -mr-10 -mb-10"></div>),
                    icon: "payments",
                };
            case "E_WALLET":
                return {
                    container: "bg-purple-600 relative overflow-hidden text-white",
                    pattern: null,
                    icon: "wallet",
                };
            case "INVESTMENT":
                return {
                    container: "bg-amber-600 relative overflow-hidden text-white",
                    pattern: null,
                    icon: "trending_up",
                };
            default:
                return {
                    container: "bg-zinc-100 dark:bg-zinc-800 relative overflow-hidden text-zinc-900 dark:text-zinc-100",
                    pattern: null,
                    icon: "account_balance_wallet",
                };
        }
    };

    const styles = getCardStyles();

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden flex flex-col group transition-colors">
            <div className={`h-40 p-6 flex flex-col justify-between ${styles.container}`}>
                {styles.pattern}
                <div className="flex items-center justify-between z-10">
                    <span className="font-medium text-sm tracking-wider opacity-90">
                        {wallet.name}
                    </span>
                    <span className="material-symbols-outlined opacity-80">
                        {styles.icon}
                    </span>
                </div>

                <div className="z-10 mt-auto">
                    <p className="opacity-60 text-xs uppercase tracking-wider mb-1">
                        {walletType.replace('_', ' ')}
                    </p>
                    <p className="font-mono text-lg tracking-widest opacity-80">
                        •••• {wallet.id.slice(-4)}
                    </p>
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Current Balance</p>
                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                            ${wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </h3>
                    </div>
                    <div className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                        {wallet.currency || 'USD'}
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={onEdit}
                        className="flex-1 px-4 py-2 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                        Edit
                    </button>
                    <button
                        onClick={onDelete}
                        className="flex-1 px-4 py-2 bg-zinc-50 dark:bg-zinc-800 hover:bg-red-50 dark:hover:bg-red-900/20 border border-zinc-200 dark:border-zinc-700 hover:border-red-200 dark:hover:border-red-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
