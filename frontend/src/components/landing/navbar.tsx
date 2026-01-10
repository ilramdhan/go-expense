import Link from "next/link";
import { ReactNode } from "react";

interface LandingNavbarProps {
    children?: ReactNode;
}

export function LandingNavbar({ children }: LandingNavbarProps) {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                        <span className="material-symbols-outlined text-xl">pie_chart</span>
                    </div>
                    <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                        Tracker
                    </span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    <NavLink href="/">Home</NavLink>
                    <NavLink href="/features">Features</NavLink>
                    <NavLink href="/pricing">Pricing</NavLink>
                    <NavLink href="/about">About</NavLink>
                    <NavLink href="/careers">Careers</NavLink>
                </nav>
                <div className="flex items-center gap-3">{children}</div>
            </div>
        </header>
    );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link
            href={href}
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
            {children}
        </Link>
    );
}
