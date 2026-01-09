import Link from "next/link";

export default function PricingPage() {
    return (
        <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white overflow-x-hidden min-h-screen flex flex-col font-display">
            <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                            <span className="material-symbols-outlined text-xl">pie_chart</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">Tracker</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Home</Link>
                        <Link href="/features" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm font-medium text-zinc-900 dark:text-white transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">About</Link>
                        <Link href="/careers" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Careers</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Sign In</Link>
                        <Link href="/register" className="bg-primary text-white hover:bg-primary/90 rounded-lg px-4 py-2 text-sm font-bold transition-colors shadow-sm shadow-primary/20">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 text-center max-w-2xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
                            Simple, transparent pricing.
                        </h1>
                        <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-8">
                            Start for free, upgrade when you need to. No hidden fees, cancel anytime.
                        </p>
                        <div className="inline-flex items-center p-1 rounded-full border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 shadow-sm">
                            <button className="rounded-full px-6 py-2 text-sm font-bold bg-zinc-900 text-white shadow-sm dark:bg-zinc-700">Monthly</button>
                            <button className="rounded-full px-6 py-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Yearly</button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
                        {/* Starter Plan */}
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 flex flex-col shadow-sm h-full">
                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                                    <span className="material-symbols-outlined">savings</span>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Basic</span>
                            </div>
                            <h3 className="text-lg font-medium text-zinc-900 dark:text-white">Starter</h3>
                            <div className="my-4 flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-zinc-900 dark:text-white">$0</span>
                                <span className="text-zinc-500 dark:text-zinc-400">/month</span>
                            </div>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Perfect for tracking personal expenses manually.</p>
                            <div className="flex-1 space-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">1 Wallet</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Manual tracking</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Basic charts</span>
                                </div>
                                <div className="flex items-center gap-3 opacity-50">
                                    <span className="material-symbols-outlined text-zinc-300 dark:text-zinc-700 text-xl">cancel</span>
                                    <span className="text-sm text-zinc-400 dark:text-zinc-600">Bank syncing</span>
                                </div>
                            </div>
                            <button className="w-full py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 font-bold text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                                Get Started
                            </button>
                        </div>

                        {/* Pro Plan */}
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-zinc-900 text-white border border-zinc-800 p-8 flex flex-col shadow-xl ring-4 ring-zinc-900/5 dark:ring-white/10 md:-mt-4 md:mb-4 h-auto md:h-[105%] z-10">
                            <div className="absolute top-0 right-0 p-4">
                                <span className="bg-primary/20 text-primary border border-primary/20 text-xs font-bold px-3 py-1 rounded-full">Popular</span>
                            </div>
                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-zinc-800 text-white">
                                    <span className="material-symbols-outlined">auto_graph</span>
                                </div>
                            </div>
                            <h3 className="text-lg font-medium text-white">Pro</h3>
                            <div className="my-4 flex items-baseline gap-1">
                                <span className="text-5xl font-bold text-white">$9</span>
                                <span className="text-zinc-400">/month</span>
                            </div>
                            <p className="text-sm text-zinc-400 mb-6">Automate everything. Sync banks and get insights.</p>
                            <div className="flex-1 space-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/20 p-0.5 rounded-full">
                                        <span className="material-symbols-outlined text-primary text-sm font-bold">check</span>
                                    </div>
                                    <span className="text-sm text-zinc-200">Unlimited Wallets</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/20 p-0.5 rounded-full">
                                        <span className="material-symbols-outlined text-primary text-sm font-bold">check</span>
                                    </div>
                                    <span className="text-sm text-zinc-200">Bank Syncing</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/20 p-0.5 rounded-full">
                                        <span className="material-symbols-outlined text-primary text-sm font-bold">check</span>
                                    </div>
                                    <span className="text-sm text-zinc-200">AI Categorization</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/20 p-0.5 rounded-full">
                                        <span className="material-symbols-outlined text-primary text-sm font-bold">check</span>
                                    </div>
                                    <span className="text-sm text-zinc-200">CSV Exports</span>
                                </div>
                            </div>
                            <button className="w-full py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-colors shadow-lg shadow-primary/20">
                                Start Free Trial
                            </button>
                        </div>

                        {/* Ultimate Plan */}
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 flex flex-col shadow-sm h-full">
                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                                    <span className="material-symbols-outlined">domain</span>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Business</span>
                            </div>
                            <h3 className="text-lg font-medium text-zinc-900 dark:text-white">Ultimate</h3>
                            <div className="my-4 flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-zinc-900 dark:text-white">$19</span>
                                <span className="text-zinc-500 dark:text-zinc-400">/month</span>
                            </div>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Collaborative tracking for families and teams.</p>
                            <div className="flex-1 space-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Everything in Pro</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Shared Wallets</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Role Permissions</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">Priority Support</span>
                                </div>
                            </div>
                            <button className="w-full py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 font-bold text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                                Contact Sales
                            </button>
                        </div>

                        {/* Security Feature */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 md:col-span-2 shadow-sm flex flex-col md:flex-row items-center gap-6">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                                        <span className="material-symbols-outlined text-xl">lock</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Bank-grade Security</h3>
                                </div>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                                    Your financial data is encrypted with AES-256 bit encryption. We never sell your data to third parties. Read is strictly read-only.
                                </p>
                                <a className="text-primary text-sm font-bold flex items-center hover:underline" href="#">
                                    Read Security Whitepaper <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                                </a>
                            </div>
                            <div className="hidden md:flex relative h-24 w-40 items-center justify-center">
                                <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full"></div>
                                <span className="material-symbols-outlined text-6xl text-emerald-500 relative z-10">verified_user</span>
                            </div>
                        </div>

                        {/* Student Discount */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-primary text-white border border-primary/50 p-8 col-span-1 shadow-sm flex flex-col justify-center text-center">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                            <h3 className="text-xl font-bold mb-2 relative z-10">Student?</h3>
                            <p className="text-primary-100 text-sm mb-4 relative z-10">Get 50% off the Pro plan with a valid student email.</p>
                            <button className="bg-white text-primary hover:bg-zinc-50 rounded-lg py-2 px-4 text-sm font-bold shadow-sm relative z-10">
                                Apply Discount
                            </button>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col items-center">
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-6">Trusted by 10,000+ people to manage their wealth</p>
                        <div className="flex gap-8 opacity-40 grayscale items-center justify-center flex-wrap">
                            <span className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-200">ACME Corp</span>
                            <span className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-200">GlobalBank</span>
                            <span className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-200">Stripe</span>
                            <span className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-200">CoinBase</span>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="border-t border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800">
                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="flex size-6 items-center justify-center rounded bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                            <span className="material-symbols-outlined text-xs">pie_chart</span>
                        </div>
                        <span className="text-sm font-semibold text-zinc-900 dark:text-white">Tracker Inc.</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8">
                        <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Privacy Policy</Link>
                        <Link href="/terms" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Terms of Service</Link>
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Twitter</Link>
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Support</Link>
                    </div>
                    <p className="text-sm text-zinc-400">© 2024 Tracker Inc.</p>
                </div>
            </footer>
        </div>
    );
}
