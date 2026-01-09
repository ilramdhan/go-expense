export interface KPIStat {
    label: string;
    value: number;
    change: number;
    changeType: "increase" | "decrease";
    period: string; // e.g., "vs last month"
    icon: string;
    trend: "up" | "down";
}

export interface SpendingPoint {
    date: string;
    amount: number;
}

export interface ExpenseCategory {
    name: string;
    amount: number;
    percentage: number;
    color: string;
}

export interface Transaction {
    id: string;
    description: string;
    category: string;
    date: string;
    amount: number;
    type: "income" | "expense";
    icon: string;
    iconBg: string; // e.g., "bg-rose-100"
    iconColor: string; // e.g., "text-rose-600"
}

export interface DashboardData {
    stats: KPIStat[];
    spendingTrend: SpendingPoint[];
    expensesBreakdown: ExpenseCategory[];
    recentTransactions: Transaction[];
    user: {
        name: string;
        email: string;
        avatar: string;
    };
}
