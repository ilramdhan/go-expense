"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export function Header() {
    const { setTheme, theme } = useTheme();
    const { user, logout } = useAuth();
    const [mounted, setMounted] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const getInitials = () => {
        if (!user) return "U";
        if (user.first_name && user.last_name) {
            return user.first_name[0] + user.last_name[0];
        }
        if (user.full_name) {
            const parts = user.full_name.split(" ");
            return parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0][0];
        }
        return user.email[0].toUpperCase();
    };

    const getDisplayName = () => {
        if (!user) return "User";
        if (user.full_name) return user.full_name;
        if (user.first_name) return user.first_name;
        return user.email.split("@")[0];
    };

    return (
        <>
            {/* Mobile Header */}
            <header className="lg:hidden h-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 sticky top-0 z-30">
                <div className="flex items-center gap-2">
                    <button className="p-2 -ml-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                    <span className="font-bold text-lg text-zinc-900 dark:text-zinc-50">ExpenseTracker</span>
                </div>
                {user?.avatar_url ? (
                    <div
                        className="size-8 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${user.avatar_url}')` }}
                    />
                ) : (
                    <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                        {getInitials()}
                    </div>
                )}
            </header>

            {/* Desktop Header (Minimal) */}
            <header className="hidden lg:flex h-16 items-center justify-end px-8 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10 border-b border-zinc-200/50 dark:border-zinc-800/50">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                    >
                        {mounted && (
                            <span className="material-symbols-outlined text-[20px]">
                                {theme === "light" ? "dark_mode" : "light_mode"}
                            </span>
                        )}
                        {!mounted && (
                            <span className="material-symbols-outlined text-[20px]">
                                dark_mode
                            </span>
                        )}
                    </button>
                    {/* <button className="relative p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-[20px]">
                            notifications
                        </span>
                        <span className="absolute top-2 right-2 size-2 bg-rose-500 rounded-full border-2 border-zinc-50 dark:border-zinc-900"></span>
                    </button> */}

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            className="flex items-center gap-2 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                        >
                            {user?.avatar_url ? (
                                <div
                                    className="size-8 rounded-full bg-cover bg-center"
                                    style={{ backgroundImage: `url('${user.avatar_url}')` }}
                                />
                            ) : (
                                <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                                    {getInitials()}
                                </div>
                            )}
                        </button>

                        {showDropdown && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowDropdown(false)}
                                />
                                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-lg z-20 overflow-hidden">
                                    <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
                                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                            {getDisplayName()}
                                        </p>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                            {user?.email}
                                        </p>
                                    </div>
                                    <div className="py-1">
                                        <a
                                            href="/settings"
                                            className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">settings</span>
                                            Settings
                                        </a>
                                        <button
                                            onClick={logout}
                                            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 w-full text-left"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">logout</span>
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
}
