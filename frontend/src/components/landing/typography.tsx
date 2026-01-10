import { ReactNode } from "react";

export function HeroTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.05] ${className}`}>
            {children}
        </h1>
    );
}

export function HeroDescription({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <p className={`text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed mx-auto ${className}`}>
            {children}
        </p>
    );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <h2 className={`text-3xl font-bold text-zinc-900 dark:text-white tracking-tight ${className}`}>
            {children}
        </h2>
    );
}

export function CardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <h3 className={`text-2xl font-bold text-zinc-900 dark:text-white tracking-tight ${className}`}>
            {children}
        </h3>
    );
}
