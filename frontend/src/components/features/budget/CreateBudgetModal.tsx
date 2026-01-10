"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { createBudget, getCategories, type Category } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

interface CreateBudgetModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const colors = [
    { name: 'emerald', hex: '#10b981' },
    { name: 'primary', hex: '#137fec' },
    { name: 'rose', hex: '#f43f5e' },
    { name: 'amber', hex: '#fbbf24' },
    { name: 'purple', hex: '#a855f7' },
    { name: 'cyan', hex: '#06b6d4' },
];

export function CreateBudgetModal({ isOpen, onClose }: CreateBudgetModalProps) {
    const [categoryId, setCategoryId] = useState("");
    const [amount, setAmount] = useState("");
    const [colorHex, setColorHex] = useState(colors[0].hex);
    const [period, setPeriod] = useState<"MONTHLY" | "WEEKLY">("MONTHLY");
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    useEffect(() => {
        if (isOpen) {
            getCategories('EXPENSE').then(setCategories).catch(console.error);
        }
    }, [isOpen]);

    const handleSubmit = async () => {
        if (!amount || parseFloat(amount) <= 0) {
            showToast('error', 'Please enter a valid amount');
            return;
        }

        setLoading(true);
        try {
            await createBudget({
                category_id: categoryId || undefined,
                amount_limit: parseFloat(amount),
                period,
                color_hex: colorHex,
            });
            showToast('success', 'Budget created successfully');
            setAmount("");
            setCategoryId("");
            onClose();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to create budget');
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
                                Create New Budget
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
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Category
                                    </span>
                                </Label>
                                <Select
                                    value={categoryId}
                                    onChange={(e) => setCategoryId(e.target.value)}
                                >
                                    <option value="">Select Category...</option>
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Budget Amount
                                    </span>
                                </Label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <span className="text-zinc-500 sm:text-sm">$</span>
                                    </div>
                                    <Input
                                        type="number"
                                        className="pl-7"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Period
                                    </span>
                                </Label>
                                <Select
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value as "MONTHLY" | "WEEKLY")}
                                >
                                    <option value="MONTHLY">Monthly</option>
                                    <option value="WEEKLY">Weekly</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>
                                    <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                        Color
                                    </span>
                                </Label>
                                <div className="flex gap-2">
                                    {colors.map((c) => (
                                        <button
                                            key={c.name}
                                            type="button"
                                            onClick={() => setColorHex(c.hex)}
                                            className={`size-8 rounded-full transition-all ${colorHex === c.hex ? 'ring-2 ring-offset-2 ring-zinc-400' : ''
                                                }`}
                                            style={{ backgroundColor: c.hex }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="inline-flex justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:opacity-50"
                            >
                                {loading ? "Creating..." : "Create Budget"}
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
