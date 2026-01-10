"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/dashboard", icon: "grid_view", label: "Overview" },
    { href: "/transactions", icon: "receipt_long", label: "Transactions" },
    { href: "/budget", icon: "pie_chart", label: "Budget" },
    { href: "/cards", icon: "credit_card", label: "Cards" },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    const isActive = (href: string) => {
        if (href === "/dashboard") {
            return pathname === "/dashboard" || pathname === "/";
        }
        return pathname.startsWith(href);
    };

    const getInitials = () => {
        if (user?.first_name && user?.last_name) {
            return user.first_name[0] + user.last_name[0];
        }
        if (user?.full_name) {
            const parts = user.full_name.split(' ');
            return parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0][0];
        }
        return user?.email?.[0]?.toUpperCase() || "U";
    };

    return (
        <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shrink-0 hidden lg:flex h-full z-20 sticky top-0 transition-colors">
            <div>
                {/* Logo Area */}
                <div className="h-16 flex items-center px-6 border-b border-zinc-100 dark:border-zinc-800">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                                <span className="material-symbols-outlined text-xl">pie_chart</span>
                            </div>
                            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                                Tracker
                            </span>
                        </div>
                    </Link>
                </div>
                {/* Navigation */}
                <nav className="flex flex-col gap-1 p-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group",
                                isActive(item.href)
                                    ? "bg-primary/10 text-primary"
                                    : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
                            )}
                        >
                            <span
                                className={cn(
                                    "material-symbols-outlined transition-colors",
                                    isActive(item.href)
                                        ? "text-primary"
                                        : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                                )}
                                style={{ fontSize: "20px" }}
                            >
                                {item.icon}
                            </span>
                            <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </div>
            {/* Bottom Actions */}
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-1">
                <Link
                    href="/settings"
                    className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group",
                        isActive("/settings")
                            ? "bg-primary/10 text-primary"
                            : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
                    )}
                >
                    <span
                        className={cn(
                            "material-symbols-outlined transition-colors",
                            isActive("/settings")
                                ? "text-primary"
                                : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                        )}
                        style={{ fontSize: "20px" }}
                    >
                        settings
                    </span>
                    <span className="text-sm font-medium">Settings</span>
                </Link>
                <Link
                    href="/settings"
                    className="mt-2 flex items-center gap-3 px-3 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    {user?.avatar_url ? (
                        <div
                            className="size-8 rounded-full bg-cover bg-center"
                            style={{ backgroundImage: `url('${user.avatar_url}')` }}
                        />
                    ) : (
                        <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                            {getInitials()}
                        </div>
                    )}
                    <div className="flex flex-col min-w-0">
                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                            {user?.full_name || user?.first_name || "User"}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            {user?.email || ""}
                        </p>
                    </div>
                </Link>
            </div>
        </aside>
    );
}
