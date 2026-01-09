"use client";

import { useState, useEffect, useCallback } from "react";
import { BudgetList } from "@/components/features/budget/BudgetList";
import { BudgetSummaryCards } from "@/components/features/budget/BudgetSummaryCards";
import { CreateBudgetModal } from "@/components/features/budget/CreateBudgetModal";
import { EditBudgetModal } from "@/components/features/budget/EditBudgetModal";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { getBudgets, deleteBudget, type Budget } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

export default function BudgetPage() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editBudget, setEditBudget] = useState<Budget | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const { showToast } = useToast();

    const fetchBudgets = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getBudgets();
            setBudgets(data);
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to load budgets');
        } finally {
            setLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        fetchBudgets();
    }, [fetchBudgets]);

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteBudget(deleteId);
            showToast('success', 'Budget deleted successfully');
            setDeleteId(null);
            fetchBudgets();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to delete budget');
        }
    };

    const totalBudget = budgets.reduce((sum, b) => sum + b.amount_limit, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + (b.spent_amount || 0), 0);
    const totalRemaining = totalBudget - totalSpent;

    const formatMonth = () => {
        return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                        Monthly Budget
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Manage your spending limits for {formatMonth()}
                    </p>
                </div>
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm active:scale-95"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Create Budget
                </button>
            </div>

            <BudgetSummaryCards
                totalBudget={totalBudget}
                totalSpent={totalSpent}
                totalRemaining={totalRemaining}
            />

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <BudgetList
                    budgets={budgets}
                    onEdit={(budget) => setEditBudget(budget)}
                    onDelete={(id) => setDeleteId(id)}
                />
            )}

            <CreateBudgetModal
                isOpen={isCreateOpen}
                onClose={() => {
                    setIsCreateOpen(false);
                    fetchBudgets();
                }}
            />

            <EditBudgetModal
                isOpen={!!editBudget}
                budget={editBudget}
                onClose={() => {
                    setEditBudget(null);
                    fetchBudgets();
                }}
            />

            <ConfirmModal
                isOpen={!!deleteId}
                title="Delete Budget"
                message="Are you sure you want to delete this budget? This action cannot be undone."
                confirmText="Delete"
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
}
