import { ReactNode } from "react";

export function LandingCard({
    children,
    className = "",
    minHeight = ""
}: {
    children: ReactNode;
    className?: string;
    minHeight?: string;
}) {
    return (
        <div className={`bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 shadow-sm flex flex-col ${minHeight} ${className}`}>
            {children}
        </div>
    )
}
