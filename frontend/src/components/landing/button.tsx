import Link from "next/link";
import { ReactNode } from "react";

interface LandingButtonProps {
    children: ReactNode;
    href?: string;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    className?: string;
    onClick?: () => void;
}

export function LandingButton({
    children,
    href,
    variant = "primary",
    size = "md",
    className = "",
    onClick,
}: LandingButtonProps) {
    let classes = "font-semibold transition-colors inline-flex items-center justify-center font-display";

    if (variant === "primary") {
        classes += " bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 shadow-sm";
    } else if (variant === "secondary") {
        // Use for "View Demo" style
        classes += " bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700";
    } else if (variant === "outline") {
        classes += " bg-transparent border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white";
    } else if (variant === "ghost") {
        classes += " text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white";
    }

    if (size === "sm") {
        classes += " px-3 py-2 text-sm rounded-lg";
    } else if (size === "md") {
        classes += " px-4 py-2 text-sm rounded-lg";
    } else if (size === "lg") {
        classes += " h-14 px-8 rounded-2xl text-base shadow-lg shadow-zinc-900/10";
    }

    if (className) {
        classes += ` ${className}`;
    }

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button className={classes} onClick={onClick}>
            {children}
        </button>
    );
}
