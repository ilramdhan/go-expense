"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { getCategories, type Category, type TransactionFilter } from "@/lib/api";

interface TransactionFiltersProps {
    onFilterChange?: (filter: Partial<TransactionFilter>) => void;
}

export function TransactionFilters({ onFilterChange }: TransactionFiltersProps) {
    const [search, setSearch] = useState("");
    const [type, setType] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        getCategories().then(setCategories).catch(console.error);
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            onFilterChange?.({
                search: search || undefined,
                type: type ? (type as 'INCOME' | 'EXPENSE') : undefined,
                category_id: categoryId || undefined,
            });
        }, 300);

        return () => clearTimeout(timeout);
    }, [search, type, categoryId, onFilterChange]);

    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3 top-3 text-zinc-400 text-[20px]">
                    search
                </span>
                <Input
                    type="text"
                    placeholder="Search transactions..."
                    className="pl-10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className="flex gap-4">
                <div className="w-40">
                    <Select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option value="">All Types</option>
                        <option value="INCOME">Income</option>
                        <option value="EXPENSE">Expense</option>
                    </Select>
                </div>
                <div className="w-40">
                    <Select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </Select>
                </div>
            </div>
        </div>
    );
}
