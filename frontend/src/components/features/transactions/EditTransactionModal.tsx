"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { updateTransaction, getCategories, getWallets, type Category, type Wallet, type Transaction } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

interface EditTransactionModalProps {
    isOpen: boolean;
    transaction: Transaction | null;
    onClose: () => void;
}

export function EditTransactionModal({ isOpen, transaction, onClose }: EditTransactionModalProps) {
    const [type, setType] = useState<"EXPENSE" | "INCOME">("EXPENSE");
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [walletId, setWalletId] = useState("");
    const [date, setDate] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);
    const [wallets, setWallets] = useState<Wallet[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const { showToast } = useToast();

    useEffect(() => {
        if (isOpen && transaction) {
            setType(transaction.type);
            setDescription(transaction.description || "");
            setAmount(transaction.amount.toString());
            setWalletId(transaction.wallet_id || "");
            setDate(transaction.transaction_date.split("T")[0]);

            // Load categories and wallets independently so one failure doesn't block the other
            setLoadingData(true);
            Promise.allSettled([
                getCategories(transaction.type),
                getWallets(),
            ]).then(([catsResult, wallsResult]) => {
                if (catsResult.status === 'fulfilled') {
                    setCategories(catsResult.value);
                    setCategoryId(transaction.category_id || (catsResult.value.length > 0 ? catsResult.value[0].id : ""));
                } else {
                    console.error('Failed to load categories:', catsResult.reason);
                }
                if (wallsResult.status === 'fulfilled') {
                    setWallets(wallsResult.value);
                } else {
                    console.error('Failed to load wallets:', wallsResult.reason);
                }
            }).finally(() => {
                setLoadingData(false);
            });
        }
    }, [isOpen, transaction]);

    const handleTypeChange = async (newType: "EXPENSE" | "INCOME") => {
        setType(newType);
        setLoadingData(true);
        try {
            const cats = await getCategories(newType);
            setCategories(cats);
            if (cats.length > 0) setCategoryId(cats[0].id);
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingData(false);
        }
    };

    const handleSubmit = async () => {
        if (!transaction || !amount || parseFloat(amount) <= 0) {
            showToast('error', 'Please enter a valid amount');
            return;
        }

        setLoading(true);

        try {
            await updateTransaction(transaction.id, {
                wallet_id: walletId || undefined,
                category_id: categoryId || undefined,
                amount: parseFloat(amount),
                type: type,
                description: description,
                transaction_date: new Date(date).toISOString(),
            });

            showToast('success', 'Transaction updated successfully');
            onClose();
        } catch (err) {
            console.error(err);
            showToast('error', 'Failed to update transaction');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !transaction) return null;

    return (
        <div className="relative z-50" role="dialog" aria-modal="true">
            <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <div className="relative transform overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-zinc-100 dark:border-zinc-800 pointer-events-auto">
                        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                                Edit Transaction
                            </h3>
                            <button onClick={onClose} className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="px-6 py-6 space-y-5">
                            <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                                <button
                                    onClick={() => handleTypeChange("EXPENSE")}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === "EXPENSE"
                                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                                        : "text-zinc-500 dark:text-zinc-400"
                                        }`}
                                >
                                    Expense
                                </button>
                                <button
                                    onClick={() => handleTypeChange("INCOME")}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === "INCOME"
                                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                                        : "text-zinc-500 dark:text-zinc-400"
                                        }`}
                                >
                                    Income
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-description">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Description
                                        </span>
                                    </Label>
                                    <Input
                                        id="edit-description"
                                        placeholder="e.g. Grocery Shopping"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor="edit-amount">
                                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                Amount
                                            </span>
                                        </Label>
                                        <Input
                                            id="edit-amount"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor="edit-wallet">
                                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                Wallet
                                            </span>
                                        </Label>
                                        <Select
                                            id="edit-wallet"
                                            value={walletId}
                                            onChange={(e) => setWalletId(e.target.value)}
                                        >
                                            <option value="">No wallet</option>
                                            {wallets.map((w) => (
                                                <option key={w.id} value={w.id}>{w.name}</option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-category">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Category
                                        </span>
                                    </Label>
                                    <Select
                                        id="edit-category"
                                        value={categoryId}
                                        onChange={(e) => setCategoryId(e.target.value)}
                                        disabled={loadingData}
                                    >
                                        {loadingData ? (
                                            <option value="">Loading categories...</option>
                                        ) : categories.length === 0 ? (
                                            <option value="">No categories available</option>
                                        ) : (
                                            categories.map((c) => (
                                                <option key={c.id} value={c.id}>{c.name}</option>
                                            ))
                                        )}
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-date">
                                        <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                            Date
                                        </span>
                                    </Label>
                                    <Input
                                        type="date"
                                        id="edit-date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="inline-flex justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:opacity-50"
                            >
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                            <button
                                onClick={onClose}
                                className="inline-flex justify-center rounded-lg bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800"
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
