"use client";

import { useState, useEffect, useCallback } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory, type Category } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

const colors = [
    { name: 'emerald', hex: '#10b981' },
    { name: 'primary', hex: '#137fec' },
    { name: 'rose', hex: '#f43f5e' },
    { name: 'amber', hex: '#fbbf24' },
    { name: 'purple', hex: '#a855f7' },
    { name: 'teal', hex: '#14b8a6' },
    { name: 'cyan', hex: '#06b6d4' },
    { name: 'indigo', hex: '#6366f1' },
];

const icons = ['restaurant', 'home', 'directions_car', 'shopping_bag', 'movie', 'payments', 'receipt', 'flight'];

export function CategorySection() {
    const [expenseCategories, setExpenseCategories] = useState<Category[]>([]);
    const [incomeCategories, setIncomeCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [addType, setAddType] = useState<'EXPENSE' | 'INCOME'>('EXPENSE');
    const [editCategory, setEditCategory] = useState<Category | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const { showToast } = useToast();

    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            const [expense, income] = await Promise.all([
                getCategories('EXPENSE'),
                getCategories('INCOME'),
            ]);
            setExpenseCategories(expense);
            setIncomeCategories(income);
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to load categories');
        } finally {
            setLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteCategory(deleteId);
            showToast('success', 'Category deleted successfully');
            setDeleteId(null);
            fetchCategories();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to delete category');
        }
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden transition-colors">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Manage Categories</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Customize income and expense categories for your transactions.</p>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-48">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Expense Categories */}
                    <div className="p-6 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-800 flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                                <span className="flex items-center justify-center size-6 rounded bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400">
                                    <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                                </span>
                                Expense Categories
                            </h3>
                            <button
                                onClick={() => { setAddType('EXPENSE'); setIsAddOpen(true); }}
                                className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
                            >
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Add
                            </button>
                        </div>
                        <div className="space-y-2">
                            {expenseCategories.length === 0 ? (
                                <p className="text-sm text-zinc-400 text-center py-4">No expense categories</p>
                            ) : (
                                expenseCategories.map((cat) => (
                                    <CategoryItem
                                        key={cat.id}
                                        category={cat}
                                        onEdit={() => setEditCategory(cat)}
                                        onDelete={() => setDeleteId(cat.id)}
                                    />
                                ))
                            )}
                        </div>
                    </div>

                    {/* Income Categories */}
                    <div className="p-6 flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                                <span className="flex items-center justify-center size-6 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                                </span>
                                Income Categories
                            </h3>
                            <button
                                onClick={() => { setAddType('INCOME'); setIsAddOpen(true); }}
                                className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
                            >
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Add
                            </button>
                        </div>
                        <div className="space-y-2">
                            {incomeCategories.length === 0 ? (
                                <p className="text-sm text-zinc-400 text-center py-4">No income categories</p>
                            ) : (
                                incomeCategories.map((cat) => (
                                    <CategoryItem
                                        key={cat.id}
                                        category={cat}
                                        onEdit={() => setEditCategory(cat)}
                                        onDelete={() => setDeleteId(cat.id)}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            <AddCategoryModal
                isOpen={isAddOpen}
                type={addType}
                onClose={() => {
                    setIsAddOpen(false);
                    fetchCategories();
                }}
            />

            <EditCategoryModal
                isOpen={!!editCategory}
                category={editCategory}
                onClose={() => {
                    setEditCategory(null);
                    fetchCategories();
                }}
            />

            <ConfirmModal
                isOpen={!!deleteId}
                title="Delete Category"
                message="Are you sure you want to delete this category? Transactions using this category will become uncategorized."
                confirmText="Delete"
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
}

function CategoryItem({ category, onEdit, onDelete }: { category: Category; onEdit: () => void; onDelete: () => void }) {
    return (
        <div className="group flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-primary/30 dark:hover:border-primary/30 hover:shadow-soft transition-all">
            <div className="flex items-center gap-3">
                <span
                    className="flex items-center justify-center size-8 rounded-lg"
                    style={{ backgroundColor: `${category.color_hex}20` }}
                >
                    <span className="material-symbols-outlined text-[18px]" style={{ color: category.color_hex }}>
                        {category.icon || 'category'}
                    </span>
                </span>
                <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">{category.name}</p>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={onEdit}
                    className="size-8 flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button
                    onClick={onDelete}
                    className="size-8 flex items-center justify-center text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-full transition-colors"
                >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
            </div>
        </div>
    );
}

function AddCategoryModal({ isOpen, type, onClose }: { isOpen: boolean; type: 'EXPENSE' | 'INCOME'; onClose: () => void }) {
    const [name, setName] = useState("");
    const [colorHex, setColorHex] = useState(colors[0].hex);
    const [icon, setIcon] = useState(icons[0]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async () => {
        if (!name.trim()) {
            showToast('error', 'Please enter a category name');
            return;
        }

        setLoading(true);
        try {
            await createCategory({ name: name.trim(), type, color_hex: colorHex, icon });
            showToast('success', 'Category created successfully');
            setName("");
            onClose();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to create category');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="relative z-50" role="dialog" aria-modal="true">
            <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-center justify-center p-4">
                    <div className="relative transform overflow-hidden rounded-xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:w-full sm:max-w-md border border-zinc-200 dark:border-zinc-800 pointer-events-auto">
                        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                Add {type === 'EXPENSE' ? 'Expense' : 'Income'} Category
                            </h3>
                            <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                                <span className="material-symbols-outlined text-[20px]">close</span>
                            </button>
                        </div>
                        <div className="px-6 py-5 space-y-4">
                            <div className="space-y-2">
                                <Label>Name</Label>
                                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Groceries" />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon</Label>
                                <div className="flex flex-wrap gap-2">
                                    {icons.map((i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setIcon(i)}
                                            className={`size-10 rounded-lg flex items-center justify-center transition-all ${icon === i ? 'bg-primary text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'}`}
                                        >
                                            <span className="material-symbols-outlined text-[20px]">{i}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Color</Label>
                                <div className="flex gap-2">
                                    {colors.map((c) => (
                                        <button
                                            key={c.name}
                                            type="button"
                                            onClick={() => setColorHex(c.hex)}
                                            className={`size-8 rounded-full transition-all ${colorHex === c.hex ? 'ring-2 ring-offset-2 ring-zinc-400' : ''}`}
                                            style={{ backgroundColor: c.hex }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button onClick={handleSubmit} disabled={loading} className="inline-flex justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:opacity-50">
                                {loading ? "Creating..." : "Create"}
                            </button>
                            <button onClick={onClose} className="inline-flex justify-center rounded-lg bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function EditCategoryModal({ isOpen, category, onClose }: { isOpen: boolean; category: Category | null; onClose: () => void }) {
    const [name, setName] = useState("");
    const [colorHex, setColorHex] = useState(colors[0].hex);
    const [icon, setIcon] = useState(icons[0]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    useEffect(() => {
        if (isOpen && category) {
            setName(category.name);
            setColorHex(category.color_hex || colors[0].hex);
            setIcon(category.icon || icons[0]);
        }
    }, [isOpen, category]);

    const handleSubmit = async () => {
        if (!category || !name.trim()) {
            showToast('error', 'Please enter a category name');
            return;
        }

        setLoading(true);
        try {
            await updateCategory(category.id, { name: name.trim(), color_hex: colorHex, icon });
            showToast('success', 'Category updated successfully');
            onClose();
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to update category');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !category) return null;

    return (
        <div className="relative z-50" role="dialog" aria-modal="true">
            <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-center justify-center p-4">
                    <div className="relative transform overflow-hidden rounded-xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:w-full sm:max-w-md border border-zinc-200 dark:border-zinc-800 pointer-events-auto">
                        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Edit Category</h3>
                            <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                                <span className="material-symbols-outlined text-[20px]">close</span>
                            </button>
                        </div>
                        <div className="px-6 py-5 space-y-4">
                            <div className="space-y-2">
                                <Label>Name</Label>
                                <Input value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon</Label>
                                <div className="flex flex-wrap gap-2">
                                    {icons.map((i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setIcon(i)}
                                            className={`size-10 rounded-lg flex items-center justify-center transition-all ${icon === i ? 'bg-primary text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'}`}
                                        >
                                            <span className="material-symbols-outlined text-[20px]">{i}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Color</Label>
                                <div className="flex gap-2">
                                    {colors.map((c) => (
                                        <button
                                            key={c.name}
                                            type="button"
                                            onClick={() => setColorHex(c.hex)}
                                            className={`size-8 rounded-full transition-all ${colorHex === c.hex ? 'ring-2 ring-offset-2 ring-zinc-400' : ''}`}
                                            style={{ backgroundColor: c.hex }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button onClick={handleSubmit} disabled={loading} className="inline-flex justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:opacity-50">
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                            <button onClick={onClose} className="inline-flex justify-center rounded-lg bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
