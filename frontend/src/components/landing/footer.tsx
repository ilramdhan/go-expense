import Link from "next/link";

export function LandingFooter() {
    return (
        <footer className="border-t border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                        <span className="material-symbols-outlined text-xs">pie_chart</span>
                    </div>
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                        Tracker Inc.
                    </span>
                </div>
                <div className="flex flex-wrap justify-center gap-8">
                    <FooterLink href="/privacy">Privacy Policy</FooterLink>
                    <FooterLink href="/terms">Terms of Service</FooterLink>
                    <FooterLink href="https://github.com/ilramdhan/go-expense">Github</FooterLink>
                    <FooterLink href="https://github.com/sponsors/ilramdhan">Support</FooterLink>
                </div>
                <p className="text-sm text-zinc-400">© 2026 Tracker Inc.</p>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
            {children}
        </Link>
    );
}
