"use client";

import { useEffect, useState } from "react";
import { ExpensesBreakdown } from "@/components/features/ExpensesBreakdown";
import { RecentTransactions } from "@/components/features/RecentTransactions";
import { SpendingChart } from "@/components/features/SpendingChart";
import { StatsCards } from "@/components/features/StatsCards";
import { useAuth } from "@/contexts/AuthContext";
import {
    getKPIStats,
    getRecentTransactions,
    getDashboardSummary,
    type KPIStat,
    type Transaction,
    type DashboardSummary
} from "@/lib/api";
import { AddTransactionModal } from "@/components/features/transactions/AddTransactionModal";

interface DisplayTransaction {
    id: string;
    description: string;
    category: string;
    date: string;
    amount: number;
    type: 'income' | 'expense';
    icon: string;
    iconBg: string;
    iconColor: string;
}

interface DisplayStat {
    label: string;
    value: number;
    change: number;
    changeType: "increase" | "decrease";
    period: string;
    icon: string;
    trend: "up" | "down";
}

export default function DashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState<DisplayStat[]>([]);
    const [transactions, setTransactions] = useState<DisplayTransaction[]>([]);
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchData = async (spendingPeriod: string = 'current_month') => {
        try {
            const [kpiStats, recentTx, dashboardSummary] = await Promise.all([
                getKPIStats(),
                getRecentTransactions(5), // Show only 5 recent transactions
                getDashboardSummary(spendingPeriod),
            ]);

            // Transform KPI stats
            const transformedStats: DisplayStat[] = kpiStats.map((s: KPIStat) => ({
                label: s.label,
                value: s.value,
                change: Math.abs(s.change),
                changeType: s.change_type,
                period: s.period,
                icon: s.icon,
                trend: s.trend,
            }));
            setStats(transformedStats);

            // Transform transactions
            const transformedTx: DisplayTransaction[] = recentTx.map((tx: Transaction) => ({
                id: tx.id,
                description: tx.description || 'Transaction',
                category: tx.category_name || 'Uncategorized',
                date: new Date(tx.transaction_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                }),
                amount: tx.type === 'EXPENSE' ? -tx.amount : tx.amount,
                type: tx.type.toLowerCase() as 'income' | 'expense',
                icon: tx.category_icon || 'receipt',
                iconBg: tx.type === 'EXPENSE' ? 'bg-rose-100' : 'bg-emerald-100',
                iconColor: tx.type === 'EXPENSE' ? 'text-rose-600' : 'text-emerald-600',
            }));
            setTransactions(transformedTx);

            setSummary(dashboardSummary);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSpendingPeriodChange = (period: 'week' | 'month' | 'year') => {
        const periodMap = {
            week: 'current_week',
            month: 'current_month',
            year: 'current_year'
        };
        // Fetch new data for the selected period
        getDashboardSummary(periodMap[period]).then(setSummary).catch(console.error);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const getFirstName = () => {
        if (!user) return 'User';
        if (user.first_name) return user.first_name;
        if (user.full_name) return user.full_name.split(' ')[0];
        return user.email.split('@')[0];
    };

    const formatDate = () => {
        return new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <>
            {/* Page Heading & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                        {getGreeting()}, {getFirstName()}
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Here is your financial summary for {formatDate()}
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm active:scale-95"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Add Transaction
                </button>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
                <StatsCards stats={stats} />
                <SpendingChart data={summary?.spending_trend || []} onPeriodChange={handleSpendingPeriodChange} />
                <ExpensesBreakdown data={summary?.expense_breakdown || []} />
                <RecentTransactions transactions={transactions} />
            </div>

            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    fetchData(); // Refresh data after adding transaction
                }}
            />
        </>
    );
}
