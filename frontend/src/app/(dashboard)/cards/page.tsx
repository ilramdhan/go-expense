"use client";

import { useState, useEffect, useCallback } from "react";
import { AddWalletModal } from "@/components/features/cards/AddWalletModal";
import { EditWalletModal } from "@/components/features/cards/EditWalletModal";
import { WalletCard } from "@/components/features/cards/WalletCard";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { getWallets, deleteWallet, type Wallet } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

export default function CardsPage() {
    const [wallets, setWallets] = useState<Wallet[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editWallet, setEditWallet] = useState<Wallet | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const { showToast } = useToast();

    const fetchWallets = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getWallets();
            setWallets(data);
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to load wallets');
        } finally {
            setLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        fetchWallets();
    }, [fetchWallets]);

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteWallet(deleteId);
            showToast('success', 'Wallet deleted successfully');
            setDeleteId(null);
            fetchWallets();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to delete wallet');
        }
    };

    const totalBalance = wallets.reduce((sum, w) => sum + w.balance, 0);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                        Wallets & Cards
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Manage your payment methods and track balances across accounts.
                    </p>
                </div>
                <button
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm active:scale-95"
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <span className="material-symbols-outlined text-[20px]">add_card</span>
                    Add New Wallet
                </button>
            </div>

            {/* Summary Card */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                            Total Balance
                        </p>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                            ${totalBalance.toLocaleString()}
                        </h2>
                    </div>
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">account_balance</span>
                    </div>
                </div>
            </div>

            {/* Wallets Grid */}
            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wallets.map((wallet) => (
                        <WalletCard
                            key={wallet.id}
                            wallet={wallet}
                            onEdit={() => setEditWallet(wallet)}
                            onDelete={() => setDeleteId(wallet.id)}
                        />
                    ))}

                    {/* Add Wallet Card */}
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex flex-col items-center justify-center min-h-[200px] rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-primary dark:hover:border-primary bg-zinc-50/50 dark:bg-zinc-800/30 transition-all group"
                    >
                        <div className="size-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined text-3xl text-zinc-400 dark:text-zinc-500 group-hover:text-primary transition-colors">
                                add_card
                            </span>
                        </div>
                        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-primary transition-colors">
                            Add another wallet
                        </span>
                    </button>
                </div>
            )}

            <AddWalletModal
                isOpen={isAddModalOpen}
                onClose={() => {
                    setIsAddModalOpen(false);
                    fetchWallets();
                }}
            />

            <EditWalletModal
                isOpen={!!editWallet}
                wallet={editWallet}
                onClose={() => {
                    setEditWallet(null);
                    fetchWallets();
                }}
            />

            <ConfirmModal
                isOpen={!!deleteId}
                title="Delete Wallet"
                message="Are you sure you want to delete this wallet? All associated transactions will remain but will no longer be linked to this wallet."
                confirmText="Delete"
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
}
