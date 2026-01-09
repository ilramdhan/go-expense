import Link from "next/link";

export default function FeaturesPage() {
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
                        <Link href="/features" className="text-sm font-medium text-zinc-900 dark:text-white transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">About</Link>
                        <Link href="/careers" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Careers</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Sign In</Link>
                        <Link href="/register" className="bg-primary text-white hover:bg-primary/90 rounded-lg px-4 py-2 text-sm font-bold transition-colors shadow-sm shadow-primary/20">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 py-12 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center max-w-2xl mx-auto">
                        <h1 className="text-4xl font-display font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
                            Powerful features.<br />Simplified for you.
                        </h1>
                        <p className="text-lg text-zinc-500 dark:text-zinc-400">
                            Everything you need to take control of your financial life, wrapped in a beautiful, intuitive interface.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(200px,auto)]">
                        {/* Smart Categorization */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 md:col-span-2 lg:col-span-2 row-span-2 shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="size-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-indigo-500 text-2xl">auto_fix_high</span>
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2">Smart Categorization</h3>
                                <p className="text-zinc-500 dark:text-zinc-400 max-w-md">
                                    Our AI automatically categorizes your transactions as soon as they happen. Say goodbye to manual sorting and hello to instant clarity.
                                </p>
                            </div>
                            <div className="mt-8 relative w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800 p-6 flex flex-col gap-3">
                                <div className="flex items-center gap-4 p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-700 shadow-sm">
                                    <div className="size-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                        <span className="material-symbols-outlined text-sm">restaurant</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-zinc-900 dark:text-white">Uber Eats</div>
                                        <div className="text-xs text-zinc-500">Just now</div>
                                    </div>
                                    <div className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-medium text-zinc-600 dark:text-zinc-300">Food & Dining</div>
                                </div>
                                <div className="flex items-center gap-4 p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-700 shadow-sm opacity-60">
                                    <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <span className="material-symbols-outlined text-sm">directions_car</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-zinc-900 dark:text-white">Shell Station</div>
                                        <div className="text-xs text-zinc-500">2 hours ago</div>
                                    </div>
                                    <div className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-medium text-zinc-600 dark:text-zinc-300">Transport</div>
                                </div>
                            </div>
                        </div>

                        {/* Goals & Budgets */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-8 col-span-1 md:col-span-1 lg:col-span-1 row-span-2 shadow-sm flex flex-col">
                            <div className="size-12 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-white text-2xl">flag</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Goals & Budgets</h3>
                            <p className="text-zinc-400 text-sm mb-8">Set monthly limits and savings goals that actually stick.</p>
                            <div className="mt-auto space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-zinc-300">
                                        <span>Travel Fund</span>
                                        <span>$1,200 / $2,000</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[60%] rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-zinc-300">
                                        <span>Monthly Groceries</span>
                                        <span>$350 / $400</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 w-[87%] rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-zinc-300">
                                        <span>New Laptop</span>
                                        <span>$800 / $1,500</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-[53%] rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Subscriptions */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 col-span-1 md:col-span-1 lg:col-span-1 shadow-sm">
                            <div className="flex items-start justify-between mb-4">
                                <div className="size-10 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-rose-500">calendar_month</span>
                                </div>
                                <div className="bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Alert</div>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">Subscriptions</h3>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">Track recurring bills and cancel unwanted subs instantly.</p>
                        </div>

                        {/* Export Data */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 col-span-1 md:col-span-1 lg:col-span-1 shadow-sm">
                            <div className="flex items-start justify-between mb-4">
                                <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-blue-500">download</span>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">Export Data</h3>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">Download your financial reports in PDF, CSV, or Excel formats.</p>
                        </div>

                        {/* Multi-Currency Support */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 md:col-span-2 lg:col-span-2 shadow-sm flex items-center justify-between">
                            <div className="max-w-xs z-10">
                                <div className="size-10 rounded-full bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-teal-500">currency_exchange</span>
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Multi-Currency Support</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Traveling? We handle exchange rates automatically. View your total net worth in your base currency.
                                </p>
                            </div>
                            <div className="hidden sm:flex flex-col gap-2 -mr-4 rotate-[-6deg] opacity-80">
                                <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 font-mono text-sm shadow-sm flex justify-between w-32">
                                    <span>USD</span> <span>$1.00</span>
                                </div>
                                <div className="px-4 py-2 bg-white dark:bg-zinc-900 rounded-lg border border-teal-200 dark:border-teal-900 text-teal-600 dark:text-teal-400 font-mono text-sm shadow-md flex justify-between w-32 scale-110 z-10">
                                    <span>EUR</span> <span>€0.92</span>
                                </div>
                                <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 font-mono text-sm shadow-sm flex justify-between w-32">
                                    <span>JPY</span> <span>¥156</span>
                                </div>
                            </div>
                        </div>

                        {/* Bank-Grade Security */}
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 md:col-span-1 lg:col-span-1 shadow-sm">
                            <div className="size-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-zinc-600 dark:text-zinc-300">lock</span>
                            </div>
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Bank-Grade Security</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                256-bit encryption and strict privacy policies ensure your data is safe.
                            </p>
                        </div>

                        {/* Receipt Scanning */}
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-[#f6f7f8] dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 col-span-1 md:col-span-1 lg:col-span-1 shadow-sm">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 flex flex-col justify-end p-6">
                                <div className="size-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-3">
                                    <span className="material-symbols-outlined text-white">receipt_long</span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1">Receipt Scanning</h3>
                                <p className="text-xs text-zinc-300">Snap a photo, we&apos;ll extract the data.</p>
                            </div>
                            <img
                                alt="Receipt Scanning"
                                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale opacity-80"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3cveiE1hze1YIXM1PViBJdY7ebGpCzzMvuQYfpSJoz-ycSUr4bAbkwNSsMKIGQ7UcfXNU882kVdpxtzD_hfalcGVC-ZmChE1ZBz0m27vV8UGdAT_anrAGFZxh4ssTqqcvkZJQtEuD9xeS-wH4XloM1HJESSt-0tdBwXUNAoW0TOueRe6E3hQiJcriVgZLk-MCVBquLg87SJg0v0VcEEZXX_5mH8GcC-s9rGRQOfc1E1RxZtaotgwL0dJ_aHtA6BG-VDJLTiEWK3g"
                            />
                        </div>
                    </div>
                    <div className="mt-12 rounded-3xl bg-primary text-white p-8 md:p-12 text-center overflow-hidden relative">
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl font-bold mb-4">Start your journey to financial freedom</h2>
                            <p className="text-primary-100 mb-8 text-lg">Join thousands of users who are mastering their money with Tracker.</p>
                            <Link href="/register" className="inline-block bg-white text-primary hover:bg-zinc-50 px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                                Get Started for Free
                            </Link>
                        </div>
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
                    </div>
                </div>
            </main>
            <footer className="border-t border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800 mt-12">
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
