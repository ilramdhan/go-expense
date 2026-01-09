import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// API base URLs - configure in next.config.js or environment
const AUTH_API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8080';
const EXPENSE_API_URL = process.env.NEXT_PUBLIC_EXPENSE_API_URL || 'http://localhost:8081';

// Token storage (in-memory for access token, cookie for refresh)
let accessToken: string | null = null;

// Auth API client
export const authApi: AxiosInstance = axios.create({
    baseURL: `${AUTH_API_URL}/api/v1`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // For cookies
});

// Expense API client
export const expenseApi: AxiosInstance = axios.create({
    baseURL: `${EXPENSE_API_URL}/api/v1`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// Add access token to requests
const addAuthHeader = (config: InternalAxiosRequestConfig) => {
    if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
};

authApi.interceptors.request.use(addAuthHeader);
expenseApi.interceptors.request.use(addAuthHeader);

// Response interceptor for token refresh
const createResponseInterceptor = (api: AxiosInstance) => {
    api.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            // If 401 and not already retrying
            if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;

                try {
                    // Try to refresh token
                    const response = await authApi.post('/auth/refresh');
                    const newToken = response.data.data.access_token;
                    setAccessToken(newToken);

                    // Retry original request
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    // Refresh failed, logout user
                    clearAccessToken();
                    if (typeof window !== 'undefined') {
                        window.location.href = '/login';
                    }
                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        }
    );
};

createResponseInterceptor(authApi);
createResponseInterceptor(expenseApi);

// Token management
export const setAccessToken = (token: string) => {
    accessToken = token;
    if (typeof window !== 'undefined') {
        localStorage.setItem('access_token', token);
    }
};

export const getAccessToken = (): string | null => {
    if (accessToken) return accessToken;
    if (typeof window !== 'undefined') {
        accessToken = localStorage.getItem('access_token');
    }
    return accessToken;
};

export const clearAccessToken = () => {
    accessToken = null;
    if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
    }
};

// Initialize token from storage
if (typeof window !== 'undefined') {
    accessToken = localStorage.getItem('access_token');
}

// ===== AUTH API FUNCTIONS =====

export interface User {
    id: string;
    email: string;
    full_name: string;
    first_name?: string;
    last_name?: string;
    bio?: string;
    avatar_url?: string;
    provider?: string;
    created_at: string;
}

export interface AuthResponse {
    access_token: string;
    user: User;
}

export interface RegisterRequest {
    email: string;
    password: string;
    full_name: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await authApi.post('/auth/register', data);
    const authData = response.data.data;
    setAccessToken(authData.access_token);
    return authData;
};

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await authApi.post('/auth/login', data);
    const authData = response.data.data;
    setAccessToken(authData.access_token);
    return authData;
};

export const logout = async (): Promise<void> => {
    try {
        await authApi.post('/auth/logout');
    } catch (e) {
        // Ignore errors
    }
    clearAccessToken();
};

export const getCurrentUser = async (): Promise<User> => {
    const response = await authApi.get('/auth/me');
    return response.data.data;
};

export const updateProfile = async (data: {
    first_name?: string;
    last_name?: string;
    bio?: string;
}): Promise<User> => {
    const response = await authApi.put('/auth/profile', data);
    return response.data.data;
};

export const changePassword = async (data: {
    old_password: string;
    new_password: string;
}): Promise<void> => {
    await authApi.put('/auth/password', data);
};

export interface UserPreferences {
    currency: string;
    date_format: string;
    email_notifications: boolean;
    budget_alerts: boolean;
    monthly_reports: boolean;
}

export const getPreferences = async (): Promise<UserPreferences> => {
    const response = await authApi.get('/auth/preferences');
    return response.data.data;
};

export const updatePreferences = async (data: Partial<UserPreferences>): Promise<UserPreferences> => {
    const response = await authApi.put('/auth/preferences', data);
    return response.data.data;
};

// OAuth URLs
export const getGoogleOAuthUrl = () => `${AUTH_API_URL}/api/v1/auth/google`;
export const getGitHubOAuthUrl = () => `${AUTH_API_URL}/api/v1/auth/github`;

// ===== EXPENSE API FUNCTIONS =====

export interface Wallet {
    id: string;
    name: string;
    currency: string;
    balance: number;
    card_number?: string;
    expiry?: string;
    provider?: string;
    icon?: string;
    type?: string;
    wallet_type?: string;
    created_at: string;
}

export interface Category {
    id: string;
    name: string;
    type: 'INCOME' | 'EXPENSE';
    icon?: string;
    color_hex?: string;
    is_default: boolean;
}

export interface Transaction {
    id: string;
    wallet_id?: string;
    category_id?: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE';
    description?: string;
    transaction_date: string;
    category_name?: string;
    category_icon?: string;
    category_color?: string;
    wallet_name?: string;
}

export interface Budget {
    id: string;
    category_id?: string;
    amount_limit: number;
    period: 'MONTHLY' | 'WEEKLY';
    color_hex?: string;
    spent_amount?: number;
    remaining_amount?: number;
    spent_percentage?: number;
    category_name?: string;
    category_icon?: string;
}

export interface KPIStat {
    label: string;
    value: number;
    change: number;
    change_type: 'increase' | 'decrease';
    period: string;
    icon: string;
    trend: 'up' | 'down';
}

export interface DashboardSummary {
    total_balance: number;
    total_income: number;
    total_expense: number;
    income_change: number;
    expense_change: number;
    spending_trend: { date: string; amount: number }[];
    expense_breakdown: { name: string; amount: number; percentage: number; color: string }[];
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    total_pages: number;
}

// Dashboard
export const getDashboardSummary = async (period = 'current_month'): Promise<DashboardSummary> => {
    const response = await expenseApi.get(`/dashboard/summary?period=${period}`);
    return response.data.data;
};

export const getKPIStats = async (): Promise<KPIStat[]> => {
    const response = await expenseApi.get('/dashboard/stats');
    return response.data.data;
};

export const getRecentTransactions = async (limit = 10): Promise<Transaction[]> => {
    const response = await expenseApi.get(`/dashboard/recent-transactions?limit=${limit}`);
    return response.data.data || [];
};

// Wallets
export const getWallets = async (): Promise<Wallet[]> => {
    const response = await expenseApi.get('/wallets');
    return response.data.data || [];
};

export const createWallet = async (data: {
    name: string;
    currency: string;
    balance?: number;
    type?: string;
    wallet_type?: string;
}): Promise<Wallet> => {
    const response = await expenseApi.post('/wallets', data);
    return response.data.data;
};

export const updateWallet = async (id: string, data: Partial<Wallet>): Promise<Wallet> => {
    const response = await expenseApi.put(`/wallets/${id}`, data);
    return response.data.data;
};

export const deleteWallet = async (id: string): Promise<void> => {
    await expenseApi.delete(`/wallets/${id}`);
};

// Categories
export const getCategories = async (type?: 'INCOME' | 'EXPENSE'): Promise<Category[]> => {
    const params = type ? `?type=${type}` : '';
    const response = await expenseApi.get(`/categories${params}`);
    return response.data.data || [];
};

export const createCategory = async (data: {
    name: string;
    type: 'INCOME' | 'EXPENSE';
    icon?: string;
    color_hex?: string;
}): Promise<Category> => {
    const response = await expenseApi.post('/categories', data);
    return response.data.data;
};

export const updateCategory = async (id: string, data: Partial<Category>): Promise<Category> => {
    const response = await expenseApi.put(`/categories/${id}`, data);
    return response.data.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
    await expenseApi.delete(`/categories/${id}`);
};

export const initializeCategories = async (): Promise<void> => {
    await expenseApi.post('/categories/initialize');
};

// Transactions
export interface TransactionFilter {
    page?: number;
    limit?: number;
    type?: 'INCOME' | 'EXPENSE';
    category_id?: string;
    wallet_id?: string;
    start_date?: string;
    end_date?: string;
    search?: string;
}

export const getTransactions = async (filter?: TransactionFilter): Promise<PaginatedResponse<Transaction>> => {
    const params = new URLSearchParams();
    if (filter) {
        Object.entries(filter).forEach(([key, value]) => {
            if (value !== undefined) params.append(key, String(value));
        });
    }
    const response = await expenseApi.get(`/transactions?${params.toString()}`);
    return response.data.data;
};

export const createTransaction = async (data: {
    wallet_id?: string;
    category_id?: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE';
    description?: string;
    transaction_date: string;
}): Promise<Transaction> => {
    const response = await expenseApi.post('/transactions', data);
    return response.data.data;
};

export const updateTransaction = async (id: string, data: Partial<Transaction>): Promise<Transaction> => {
    const response = await expenseApi.put(`/transactions/${id}`, data);
    return response.data.data;
};

export const deleteTransaction = async (id: string): Promise<void> => {
    await expenseApi.delete(`/transactions/${id}`);
};

// Budgets
export const getBudgets = async (): Promise<Budget[]> => {
    const response = await expenseApi.get('/budgets');
    return response.data.data || [];
};

export const createBudget = async (data: {
    category_id?: string;
    amount_limit: number;
    period: 'MONTHLY' | 'WEEKLY';
    color_hex?: string;
}): Promise<Budget> => {
    const response = await expenseApi.post('/budgets', data);
    return response.data.data;
};

export const updateBudget = async (id: string, data: Partial<Budget>): Promise<Budget> => {
    const response = await expenseApi.put(`/budgets/${id}`, data);
    return response.data.data;
};

export const deleteBudget = async (id: string): Promise<void> => {
    await expenseApi.delete(`/budgets/${id}`);
};

// ===== LEGACY API SUPPORT (for existing dashboard code) =====
// This provides backward compatibility with the existing mock data structure

export const getDashboardData = async () => {
    const token = getAccessToken();

    // If not authenticated, return mock data for demo
    if (!token) {
        const mockData = await import('@/data/mock-data.json');
        return mockData.default;
    }

    try {
        const [stats, recentTx, user] = await Promise.all([
            getKPIStats(),
            getRecentTransactions(10),
            getCurrentUser(),
        ]);

        // Transform to match existing frontend types
        const transformedStats = stats.map(s => ({
            label: s.label,
            value: s.value,
            change: Math.abs(s.change),
            changeType: s.change_type,
            period: s.period,
            icon: s.icon,
            trend: s.trend,
        }));

        const transformedTransactions = recentTx.map(tx => ({
            id: tx.id,
            description: tx.description || 'Transaction',
            category: tx.category_name || 'Uncategorized',
            date: new Date(tx.transaction_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: tx.type === 'EXPENSE' ? -tx.amount : tx.amount,
            type: tx.type.toLowerCase() as 'income' | 'expense',
            icon: tx.category_icon || 'receipt',
            iconBg: tx.type === 'EXPENSE' ? 'bg-rose-100' : 'bg-emerald-100',
            iconColor: tx.type === 'EXPENSE' ? 'text-rose-600' : 'text-emerald-600',
        }));

        return {
            stats: transformedStats,
            spendingTrend: [],
            expensesBreakdown: [],
            recentTransactions: transformedTransactions,
            user: {
                name: user.full_name || user.email,
                email: user.email,
                avatar: user.avatar_url || '',
            },
        };
    } catch (error) {
        // Fall back to mock data if API fails
        const mockData = await import('@/data/mock-data.json');
        return mockData.default;
    }
};
