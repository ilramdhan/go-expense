"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { createTransaction, getCategories, getWallets, type Category, type Wallet } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

export function AddTransactionModal({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    const { showToast } = useToast();
    const [type, setType] = useState<"EXPENSE" | "INCOME">("EXPENSE");
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [walletId, setWalletId] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [wallets, setWallets] = useState<Wallet[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            // Fetch categories and wallets
            Promise.all([
                getCategories(type),
                getWallets(),
            ]).then(([cats, walls]) => {
                setCategories(cats);
                setWallets(walls);
                if (cats.length > 0) setCategoryId(cats[0].id);
                if (walls.length > 0) setWalletId(walls[0].id);
            }).catch(console.error);
        }
    }, [isOpen, type]);

    const handleTypeChange = async (newType: "EXPENSE" | "INCOME") => {
        setType(newType);
        try {
            const cats = await getCategories(newType);
            setCategories(cats);
            if (cats.length > 0) setCategoryId(cats[0].id);
        } catch (e) {
            console.error(e);
        }
    };

    const handleSubmit = async () => {
        if (!amount || parseFloat(amount) <= 0) {
            setError("Please enter a valid amount");
            showToast('error', 'Please enter a valid amount');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await createTransaction({
                wallet_id: walletId || undefined,
                category_id: categoryId || undefined,
                amount: parseFloat(amount),
                type: type,
                description: description,
                transaction_date: new Date(date).toISOString(),
            });

            // Reset form
            setDescription("");
            setAmount("");
            setDate(new Date().toISOString().split("T")[0]);

            showToast('success', 'Transaction saved successfully');
            onClose();
        } catch (err) {
            console.error(err);
            setError("Failed to save transaction. Please try again.");
            showToast('error', 'Failed to save transaction');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            aria-labelledby="modal-title"
            aria-modal="true"
            className="relative z-50"
            role="dialog"
        >
            <div
                className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <div className="relative transform overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-zinc-100 dark:border-zinc-800 pointer-events-auto">
                        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100" id="modal-title">
                                Add Transaction
                            </h3>
                            <button onClick={onClose} className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300 transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="px-6 py-6 space-y-5">
                            {error && (
                                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}
                            <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                                <button
                                    onClick={() => handleTypeChange("EXPENSE")}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === "EXPENSE"
                                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                                        }`}
                                >
                                    Expense
                                </button>
                                <button
                                    onClick={() => handleTypeChange("INCOME")}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === "INCOME"
                                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                                        }`}
                                >
                                    Income
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="description">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Description
                                        </span>
                                    </Label>
                                    <Input
                                        id="description"
                                        placeholder="e.g. Grocery Shopping"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor="amount">
                                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                Amount
                                            </span>
                                        </Label>
                                        <Input
                                            id="amount"
                                            placeholder="0.00"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor="wallet">
                                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                Wallet
                                            </span>
                                        </Label>
                                        <Select
                                            id="wallet"
                                            value={walletId}
                                            onChange={(e) => setWalletId(e.target.value)}
                                        >
                                            <option value="">No wallet</option>
                                            {wallets.map((wallet) => (
                                                <option key={wallet.id} value={wallet.id}>
                                                    {wallet.name}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Category
                                        </span>
                                    </Label>
                                    <Select
                                        id="category"
                                        value={categoryId}
                                        onChange={(e) => setCategoryId(e.target.value)}
                                    >
                                        {categories.length === 0 ? (
                                            <option value="">No categories available</option>
                                        ) : (
                                            categories.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </option>
                                            ))
                                        )}
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="date">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Date
                                        </span>
                                    </Label>
                                    <Input
                                        type="date"
                                        id="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button
                                className="inline-flex w-full justify-center rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 sm:w-auto disabled:opacity-50"
                                onClick={handleSubmit}
                                type="button"
                                disabled={loading}
                            >
                                {loading ? "Saving..." : "Save Transaction"}
                            </button>
                            <button
                                className="inline-flex w-full justify-center rounded-lg bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 sm:w-auto"
                                onClick={onClose}
                                type="button"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
