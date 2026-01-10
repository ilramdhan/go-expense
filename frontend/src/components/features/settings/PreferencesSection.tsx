"use client";

import { useState, useEffect } from "react";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import { useToast } from "@/contexts/ToastContext";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { getPreferences, updatePreferences, getTransactions } from "@/lib/api";

export function PreferencesSection() {
    const [currency, setCurrency] = useState("USD");
    const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [budgetAlerts, setBudgetAlerts] = useState(false);
    const [monthlyReports, setMonthlyReports] = useState(true);
    const [loading, setLoading] = useState(false);
    const [exporting, setExporting] = useState(false);
    const [showResetConfirm, setShowResetConfirm] = useState(false);
    const { showToast } = useToast();

    useEffect(() => {
        const loadPreferences = async () => {
            try {
                const prefs = await getPreferences();
                if (prefs) {
                    setCurrency(prefs.currency || "USD");
                    setDateFormat(prefs.date_format || "MM/DD/YYYY");
                    setEmailNotifications(prefs.email_notifications ?? true);
                    setBudgetAlerts(prefs.budget_alerts ?? false);
                    setMonthlyReports(prefs.monthly_reports ?? true);
                }
            } catch (error) {
                console.error(error);
            }
        };
        loadPreferences();
    }, []);

    const handleSave = async () => {
        setLoading(true);
        try {
            await updatePreferences({
                currency,
                date_format: dateFormat,
                email_notifications: emailNotifications,
                budget_alerts: budgetAlerts,
                monthly_reports: monthlyReports,
            });
            showToast('success', 'Preferences saved successfully');
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to save preferences');
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        setExporting(true);
        try {
            const result = await getTransactions({ page: 1, limit: 10000 });
            const transactions = result.data || [];

            if (transactions.length === 0) {
                showToast('warning', 'No transactions to export');
                return;
            }

            // Create CSV content
            const headers = ['Date', 'Description', 'Category', 'Type', 'Amount', 'Wallet'];
            const rows = transactions.map(t => [
                t.transaction_date.split('T')[0],
                t.description || '',
                t.category_name || '',
                t.type,
                t.amount.toString(),
                t.wallet_name || '',
            ]);

            const csvContent = [headers, ...rows]
                .map(row => row.map(cell => `"${cell}"`).join(','))
                .join('\n');

            // Download file
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

            showToast('success', 'Transactions exported successfully');
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to export transactions');
        } finally {
            setExporting(false);
        }
    };

    const handleReset = async () => {
        showToast('info', 'Reset feature is not implemented in the backend yet');
        setShowResetConfirm(false);
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden transition-colors">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Application Preferences</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Customize currency, notifications, and export options.</p>
            </div>
            <div className="p-6 space-y-8">
                {/* General Section */}
                <div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider text-xs">General</h3>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Display Currency
                                    </span>
                                </Label>
                                <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                                    <option value="USD">USD - US Dollar ($)</option>
                                    <option value="EUR">EUR - Euro (€)</option>
                                    <option value="GBP">GBP - British Pound (£)</option>
                                    <option value="JPY">JPY - Japanese Yen (¥)</option>
                                    <option value="IDR">IDR - Indonesian Rupiah (Rp)</option>
                                    <option value="SGD">SGD - Singapore Dollar (S$)</option>
                                </Select>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">This will be used for all financial reports.</p>
                            </div>
                            <div className="space-y-1.5">
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Date Format
                                    </span>
                                </Label>
                                <Select value={dateFormat} onChange={(e) => setDateFormat(e.target.value)}>
                                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                </Select>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">Choose how dates are displayed across the app.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 my-6"></div>

                {/* Notifications Section */}
                <div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider text-xs">Notifications</h3>
                    <div className="space-y-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Email Notifications</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">Receive weekly financial summaries and alerts.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={emailNotifications}
                                    onChange={(e) => setEmailNotifications(e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-zinc-200 dark:bg-zinc-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Budget Alerts</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">Get notified when you exceed 80% of a category budget.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={budgetAlerts}
                                    onChange={(e) => setBudgetAlerts(e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-zinc-200 dark:bg-zinc-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Monthly Reports</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">Automated PDF report sent to your email.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={monthlyReports}
                                    onChange={(e) => setMonthlyReports(e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-zinc-200 dark:bg-zinc-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 my-6"></div>

                {/* Data Management Section */}
                <div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider text-xs">Data Management</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400">
                                    <span className="material-symbols-outlined text-[20px]">download</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Export Data</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Download all your transactions as CSV.</p>
                                </div>
                            </div>
                            <button
                                onClick={handleExport}
                                disabled={exporting}
                                className="px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 rounded-lg shadow-sm transition-colors disabled:opacity-50"
                            >
                                {exporting ? "Exporting..." : "Download CSV"}
                            </button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700 text-rose-500 dark:text-rose-400">
                                    <span className="material-symbols-outlined text-[20px]">delete_forever</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Reset Data</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Clear all transactions and budget history.</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowResetConfirm(true)}
                                className="px-3 py-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 bg-white dark:bg-zinc-800 border border-rose-200 dark:border-rose-900/30 hover:bg-rose-50 dark:hover:bg-rose-900/10 rounded-lg shadow-sm transition-colors"
                            >
                                Reset All
                            </button>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-800/30 -mx-6 -mb-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 mt-8">
                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 shadow-sm transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Preferences"}
                    </button>
                </div>
            </div>

            <ConfirmModal
                isOpen={showResetConfirm}
                title="Reset All Data"
                message="This will permanently delete all your transactions, budgets, wallets, and categories. This action cannot be undone."
                confirmText="Reset Everything"
                confirmVariant="danger"
                onConfirm={handleReset}
                onCancel={() => setShowResetConfirm(false)}
            />
        </div>
    );
}
