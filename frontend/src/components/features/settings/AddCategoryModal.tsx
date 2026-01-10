"use client";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { useState } from "react";

export function AddCategoryModal() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className="text-xs font-medium text-primary hover:text-primary/80 flex items-center gap-1.5 px-2 py-1.5 rounded-lg hover:bg-primary/5 transition-colors"
                onClick={() => setIsOpen(true)}
            >
                <span className="material-symbols-outlined text-[16px]">add</span> Add New
            </button>

            {isOpen && (
                <div
                    className="relative z-50"
                    aria-labelledby="modal-title"
                    role="dialog"
                    aria-modal="true"
                >
                    <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm transition-opacity"></div>
                    <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                            <div className="relative transform overflow-hidden rounded-xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-zinc-200 dark:border-zinc-800">
                                <div className="bg-white dark:bg-zinc-900 px-4 pb-4 pt-5 sm:p-6 sm:pb-4 border-b border-zinc-100 dark:border-zinc-800">
                                    <div className="flex items-center justify-between">
                                        <h3
                                            className="text-lg font-semibold leading-6 text-zinc-900 dark:text-zinc-100"
                                            id="modal-title"
                                        >
                                            Add New Category
                                        </h3>
                                        <button
                                            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-full p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <span className="material-symbols-outlined text-[20px]">
                                                close
                                            </span>
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-zinc-900 px-4 py-5 sm:p-6">
                                    <div className="space-y-4">
                                        <div className="space-y-3">
                                            <Label>
                                                <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                    Category Name
                                                </span>
                                            </Label>
                                            <Input
                                                type="text"
                                                placeholder="e.g. Subscriptions"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <Label>
                                                <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                    Type
                                                </span>
                                            </Label>
                                            <Select>
                                                <option>Expense</option>
                                                <option>Income</option>
                                            </Select>
                                        </div>
                                        <div className="space-y-3">
                                            <Label>
                                                <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal">
                                                    Color
                                                </span>
                                            </Label>
                                            <div className="flex gap-2">
                                                <button className="size-8 rounded-full bg-emerald-500 ring-offset-2 focus:ring-2 focus:ring-emerald-500"></button>
                                                <button className="size-8 rounded-full bg-primary ring-offset-2 focus:ring-2 focus:ring-primary"></button>
                                                <button className="size-8 rounded-full bg-rose-500 ring-offset-2 focus:ring-2 focus:ring-rose-500"></button>
                                                <button className="size-8 rounded-full bg-amber-400 ring-offset-2 focus:ring-2 focus:ring-amber-400"></button>
                                                <button className="size-8 rounded-full bg-purple-500 ring-offset-2 focus:ring-2 focus:ring-purple-500"></button>
                                                <button className="size-8 rounded-full bg-zinc-500 ring-offset-2 focus:ring-2 focus:ring-zinc-500"></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-zinc-50 dark:bg-zinc-800/50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 border-t border-zinc-100 dark:border-zinc-800">
                                    <button
                                        type="button"
                                        className="inline-flex w-full justify-center rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 sm:ml-3 sm:w-auto transition-colors"
                                    >
                                        Create Category
                                    </button>
                                    <button
                                        type="button"
                                        className="mt-3 inline-flex w-full justify-center rounded-lg bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 sm:mt-0 sm:w-auto transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
