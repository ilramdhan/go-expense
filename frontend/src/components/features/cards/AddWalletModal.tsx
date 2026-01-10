"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { createWallet } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

interface AddWalletModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const walletTypes = [
    { value: 'CASH', label: 'Cash' },
    { value: 'BANK', label: 'Bank Account' },
    { value: 'CREDIT_CARD', label: 'Credit Card' },
    { value: 'DEBIT_CARD', label: 'Debit Card' },
    { value: 'E_WALLET', label: 'E-Wallet' },
    { value: 'INVESTMENT', label: 'Investment' },
];

const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'IDR', 'SGD'];

export function AddWalletModal({ isOpen, onClose }: AddWalletModalProps) {
    const [name, setName] = useState("");
    const [walletType, setWalletType] = useState("BANK");
    const [currency, setCurrency] = useState("USD");
    const [balance, setBalance] = useState("");
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async () => {
        if (!name.trim()) {
            showToast('error', 'Please enter a wallet name');
            return;
        }

        setLoading(true);
        try {
            await createWallet({
                name: name.trim(),
                wallet_type: walletType,
                currency,
                balance: parseFloat(balance) || 0,
            });
            showToast('success', 'Wallet created successfully');
            setName("");
            setBalance("");
            onClose();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to create wallet');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="relative z-50" role="dialog" aria-modal="true">
            <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <div className="relative transform overflow-hidden rounded-xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-zinc-200 dark:border-zinc-800 pointer-events-auto">
                        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                Add New Wallet
                            </h3>
                            <button
                                onClick={onClose}
                                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                            >
                                <span className="material-symbols-outlined text-[20px]">close</span>
                            </button>
                        </div>
                        <div className="px-6 py-5 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="wallet-name">
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Wallet Name
                                    </span>
                                </Label>
                                <Input
                                    type="text"
                                    id="wallet-name"
                                    placeholder="e.g. Main Checking"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="wallet-type">
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Wallet Type
                                    </span>
                                </Label>
                                <Select
                                    id="wallet-type"
                                    value={walletType}
                                    onChange={(e) => setWalletType(e.target.value)}
                                >
                                    {walletTypes.map((t) => (
                                        <option key={t.value} value={t.value}>{t.label}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="currency">
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Currency
                                    </span>
                                </Label>
                                <Select
                                    id="currency"
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                >
                                    {currencies.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="balance">
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Initial Balance
                                    </span>
                                </Label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <span className="text-zinc-500 sm:text-sm">$</span>
                                    </div>
                                    <Input
                                        type="number"
                                        id="balance"
                                        className="pl-7"
                                        placeholder="0.00"
                                        value={balance}
                                        onChange={(e) => setBalance(e.target.value)}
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
                                {loading ? "Saving..." : "Save Wallet"}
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
