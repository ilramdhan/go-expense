"use client";

import { AddTransactionModal } from "@/components/features/transactions/AddTransactionModal";
import { EditTransactionModal } from "@/components/features/transactions/EditTransactionModal";
import { TransactionFilters } from "@/components/features/transactions/TransactionFilters";
import { TransactionTable } from "@/components/features/transactions/TransactionTable";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { getTransactions, deleteTransaction, type Transaction, type TransactionFilter } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";
import { useState, useEffect, useCallback, useRef } from "react";

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editTransaction, setEditTransaction] = useState<Transaction | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [filter, setFilter] = useState<TransactionFilter>({ page: 1, limit: 20 });
    const [totalPages, setTotalPages] = useState(1);
    const { showToast } = useToast();
    const showToastRef = useRef(showToast);
    showToastRef.current = showToast;

    const fetchTransactions = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getTransactions(filter);
            setTransactions(result.data || []);
            setTotalPages(result.total_pages || 1);
        } catch (error) {
            console.error(error);
            showToastRef.current('error', 'Failed to load transactions');
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteTransaction(deleteId);
            showToast('success', 'Transaction deleted successfully');
            setDeleteId(null);
            fetchTransactions();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to delete transaction');
        }
    };

    const handleFilterChange = (newFilter: Partial<TransactionFilter>) => {
        setFilter(prev => ({ ...prev, ...newFilter, page: 1 }));
    };

    return (
        <>
            {/* Page Heading & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                        Transactions
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        All list of your transactions.
                    </p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm active:scale-95"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Add Transaction
                </button>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <TransactionTable
                    transactions={transactions}
                    onEdit={(tx) => setEditTransaction(tx)}
                    onDelete={(id) => setDeleteId(id)}
                />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setFilter(prev => ({ ...prev, page: i + 1 }))}
                            className={`px-3 py-1 rounded-lg text-sm ${filter.page === i + 1
                                ? 'bg-primary text-white'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}

            <AddTransactionModal
                isOpen={isAddModalOpen}
                onClose={() => {
                    setIsAddModalOpen(false);
                    fetchTransactions();
                }}
            />

            <EditTransactionModal
                isOpen={!!editTransaction}
                transaction={editTransaction}
                onClose={() => {
                    setEditTransaction(null);
                    fetchTransactions();
                }}
            />

            <ConfirmModal
                isOpen={!!deleteId}
                title="Delete Transaction"
                message="Are you sure you want to delete this transaction? This action cannot be undone."
                confirmText="Delete"
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </>
    );
}
