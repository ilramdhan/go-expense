import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="relative flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 overflow-x-hidden selection:bg-zinc-200 dark:selection:bg-zinc-800 font-display">
            <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                            <span className="material-symbols-outlined text-xl">pie_chart</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">Tracker</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Home</Link>
                        <Link href="/features" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">About</Link>
                        <Link href="/careers" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Careers</Link>
                    </nav>
                    <div className="flex items-center gap-3">
                        <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white px-3 py-2">Sign In</Link>
                        <Link href="/register" className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 rounded-lg px-4 py-2 text-sm font-semibold transition-colors shadow-sm">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-min">
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 lg:col-span-4 shadow-sm min-h-[480px] flex flex-col justify-center">
                            <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8">
                                <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 shadow-sm">
                                    <span className="material-symbols-outlined mr-1.5 text-[16px] text-emerald-500">check_circle</span>
                                    Version 2.0 is live
                                </div>
                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
                                    Master your money <br /> with <span className="text-zinc-400">absolute clarity.</span>
                                </h1>
                                <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed mx-auto">
                                    The minimalist expense tracker for the modern era. Track spending, visualize habits, and save more without the clutter.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
                                    <Link href="/register" className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 h-14 px-8 rounded-2xl font-semibold transition-all shadow-lg shadow-zinc-900/10 flex items-center justify-center gap-2 text-base">
                                        Start Tracking Free
                                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </Link>
                                    <button className="bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 h-14 px-8 rounded-2xl font-semibold transition-all flex items-center justify-center text-base">
                                        View Demo
                                    </button>
                                </div>
                            </div>
                            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
                        </div>
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 col-span-1 md:col-span-1 lg:col-span-2 shadow-sm min-h-[380px] flex flex-col justify-between">
                            <div className="flex flex-col gap-3 relative z-10">
                                <div className="size-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-2">
                                    <span className="material-symbols-outlined text-zinc-900 dark:text-white">insights</span>
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">Deep Analytics</h3>
                                <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm leading-relaxed">
                                    Visualize your spending patterns with beautiful, easy-to-read charts that help you save 20% more monthly.
                                </p>
                            </div>
                            <div className="mt-8 relative h-52 w-full rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-5 flex items-end gap-3 justify-between overflow-hidden">
                                <div className="absolute inset-0 flex flex-col justify-between p-5 pointer-events-none">
                                    <div className="w-full h-px bg-zinc-200/50 dark:bg-zinc-800"></div>
                                    <div className="w-full h-px bg-zinc-200/50 dark:bg-zinc-800"></div>
                                    <div className="w-full h-px bg-zinc-200/50 dark:bg-zinc-800"></div>
                                    <div className="w-full h-px bg-zinc-200/50 dark:bg-zinc-800"></div>
                                </div>
                                <div className="w-full bg-emerald-500/10 rounded-t-md h-[40%] hover:h-[45%] transition-all duration-500 relative group/bar cursor-crosshair">
                                    <div className="absolute bottom-0 w-full bg-emerald-500 h-[80%] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="w-full bg-emerald-500/10 rounded-t-md h-[60%] hover:h-[65%] transition-all duration-500 relative group/bar cursor-crosshair">
                                    <div className="absolute bottom-0 w-full bg-emerald-500 h-[85%] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="w-full bg-rose-500/10 rounded-t-md h-[80%] hover:h-[85%] transition-all duration-500 relative group/bar cursor-crosshair">
                                    <div className="absolute bottom-0 w-full bg-rose-500 h-[92%] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="w-full bg-emerald-500/10 rounded-t-md h-[50%] hover:h-[55%] transition-all duration-500 relative group/bar cursor-crosshair">
                                    <div className="absolute bottom-0 w-full bg-emerald-500 h-[70%] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="w-full bg-emerald-500/10 rounded-t-md h-[70%] hover:h-[75%] transition-all duration-500 relative group/bar cursor-crosshair">
                                    <div className="absolute bottom-0 w-full bg-emerald-500 h-[80%] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                            </div>
                        </div>
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 col-span-1 lg:col-span-1 shadow-sm min-h-[380px]">
                            <div className="flex flex-col h-full">
                                <div className="size-10 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-amber-500">bolt</span>
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2">Lightning Fast</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">
                                    Zero friction. Log expenses in seconds with smart categorization.
                                </p>
                                <div className="mt-auto relative w-full">
                                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-800"></div>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-center gap-3 opacity-40 blur-[0.5px]">
                                            <div className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-600 ml-[13px] relative z-10"></div>
                                            <div className="h-10 w-full bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700"></div>
                                        </div>
                                        <div className="flex items-center gap-3 transform translate-x-1 transition-transform">
                                            <div className="size-3 rounded-full bg-emerald-500 ml-[11px] ring-4 ring-white dark:ring-zinc-900 relative z-10"></div>
                                            <div className="flex-1 p-3 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="size-6 rounded bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[14px] text-zinc-600">coffee</span>
                                                    </div>
                                                    <div className="w-16 h-2 bg-zinc-200 dark:bg-zinc-600 rounded-full"></div>
                                                </div>
                                                <span className="text-xs font-bold text-zinc-900 dark:text-white">-$4.50</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 opacity-40 blur-[0.5px]">
                                            <div className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-600 ml-[13px] relative z-10"></div>
                                            <div className="h-10 w-full bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-900 text-white border border-zinc-800 p-6 md:p-8 col-span-1 lg:col-span-1 shadow-sm min-h-[380px]">
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-zinc-700/30 rounded-full blur-3xl pointer-events-none"></div>
                            <div className="relative z-10 h-full flex flex-col">
                                <div className="mb-auto">
                                    <div className="size-10 rounded-full bg-zinc-800 flex items-center justify-center mb-4">
                                        <span className="material-symbols-outlined text-white">wallet</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Multi-Wallet</h3>
                                    <p className="text-zinc-400 text-sm">Connect all your accounts. Banks, crypto, and cash in one view.</p>
                                </div>
                                <div className="relative h-48 mt-6 w-full flex justify-center items-center perspective-1000">
                                    <div className="absolute top-8 w-3/4 h-32 bg-zinc-800 rounded-xl transform rotate-[-6deg] opacity-60 border border-zinc-700 shadow-xl transition-transform hover:rotate-[-8deg]"></div>
                                    <div className="absolute top-4 w-3/4 h-32 bg-zinc-700 rounded-xl transform rotate-[3deg] opacity-80 border border-zinc-600 shadow-xl transition-transform hover:rotate-[5deg]"></div>
                                    <div className="absolute top-0 w-3/4 h-32 bg-gradient-to-br from-zinc-800 to-black rounded-xl border border-zinc-700 shadow-2xl flex flex-col p-4 justify-between transform transition-transform hover:-translate-y-2 hover:scale-105">
                                        <div className="flex justify-between items-start">
                                            <div className="w-10 h-6 bg-zinc-600/50 rounded flex items-center justify-center">
                                                <div className="size-3 bg-rose-500 rounded-full opacity-70"></div>
                                                <div className="size-3 bg-amber-500 rounded-full -ml-1.5 opacity-70"></div>
                                            </div>
                                            <span className="material-symbols-outlined text-zinc-500 text-sm">contactless</span>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-1.5 opacity-50">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span className="text-xs font-mono text-zinc-400">EXP 12/28</span>
                                                <span className="text-sm font-mono text-white">VISA</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 col-span-1 md:col-span-2 lg:col-span-2 shadow-sm flex flex-col justify-center min-h-[240px]">
                            <div className="flex flex-col gap-6 w-full justify-between h-full">
                                <div className="flex items-center gap-1 text-amber-500">
                                    <span className="material-symbols-outlined text-lg fill-1">star</span>
                                    <span className="material-symbols-outlined text-lg fill-1">star</span>
                                    <span className="material-symbols-outlined text-lg fill-1">star</span>
                                    <span className="material-symbols-outlined text-lg fill-1">star</span>
                                    <span className="material-symbols-outlined text-lg fill-1">star</span>
                                </div>
                                <p className="text-lg md:text-xl font-medium text-zinc-900 dark:text-white leading-relaxed">
                                    &quot;The design is incredibly clean and intuitive. It&apos;s the first time I actually enjoy tracking my expenses. The bento grid layout is just a joy to use.&quot;
                                </p>
                                <div className="flex items-center gap-4 mt-auto">
                                    <img alt="Sarah J." className="h-10 w-10 rounded-full object-cover ring-2 ring-zinc-100 dark:ring-zinc-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3cveiE1hze1YIXM1PViBJdY7ebGpCzzMvuQYfpSJoz-ycSUr4bAbkwNSsMKIGQ7UcfXNU882kVdpxtzD_hfalcGVC-ZmChE1ZBz0m27vV8UGdAT_anrAGFZxh4ssTqqcvkZJQtEuD9xeS-wH4XloM1HJESSt-0tdBwXUNAoW0TOueRe6E3hQiJcriVgZLk-MCVBquLg87SJg0v0VcEEZXX_5mH8GcC-s9rGRQOfc1E1RxZtaotgwL0dJ_aHtA6BG-VDJLTiEWK3g" />
                                    <div>
                                        <div className="text-sm font-bold text-zinc-900 dark:text-white">Sarah Jenkins</div>
                                        <div className="text-xs text-zinc-500">Product Designer</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 p-6 md:p-8 col-span-1 md:col-span-2 lg:col-span-2 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 min-h-[240px]">
                            <div className="text-center md:text-left max-w-md">
                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Ready to take control?</h3>
                                <p className="text-zinc-600 dark:text-zinc-400 mb-6">Join 10,000+ users saving money today. No credit card required.</p>
                                <div className="flex -space-x-3 justify-center md:justify-start">
                                    <img alt="User 1" className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-zinc-900 grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3cveiE1hze1YIXM1PViBJdY7ebGpCzzMvuQYfpSJoz-ycSUr4bAbkwNSsMKIGQ7UcfXNU882kVdpxtzD_hfalcGVC-ZmChE1ZBz0m27vV8UGdAT_anrAGFZxh4ssTqqcvkZJQtEuD9xeS-wH4XloM1HJESSt-0tdBwXUNAoW0TOueRe6E3hQiJcriVgZLk-MCVBquLg87SJg0v0VcEEZXX_5mH8GcC-s9rGRQOfc1E1RxZtaotgwL0dJ_aHtA6BG-VDJLTiEWK3g" />
                                    <img alt="User 2" className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-zinc-900 grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_WPK2JBwQ6YjA3TkRY7sm-CXOyjr_orkWySeUwlRCfDPBRjjlMOfj6vzaoigsu38gqtSYJPjiUjyP19xSMfdXZ0laIhaEhVDGfe2VgMm7U9uk9opLIuaEdQxwhat9hIMtbttKU2mhFvCaZKUV9FG9p93fBUlQPQSJzfvrX_cvoqaSwbBxcgIqQLCGOHZhJNKUK-o5Qqrhfw6oej_K7ZRbwmmT1FzxVbfJW6zGftXqWvVpAMvCfDfMaNRhoUYKPSnK2e1RFfcRqWs" />
                                    <img alt="User 3" className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-zinc-900 grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgqaWjnE7g3qHeQyGYDPiTOFvAHQgFxyT_5384SS7lJFKn8Mn79SEV5wbdxlR6-21ZVFhxRxnfffb8_wpYIkMBAtlxf0-oxMnn-IhDqUAzB3tXXmfPB6cBlknfWro7OTT3g8bZrYZIdqqJn1m7Hv45wnZ2UyShn0xtpT6tMtphbqgkLvkeXLfkEMs_fjUfMx86GNAKMDuiXsBNaSTzzB7IRkVHxOzyIBk3e1jJAfjKEyzG5ci_MJM_NB3xfOmSPEgldZYbZrNWPqo" />
                                    <div className="h-8 w-8 rounded-full ring-2 ring-white dark:ring-zinc-900 bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                                        +2k
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3 w-full md:w-auto">
                                <Link href="/register" className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 rounded-xl px-8 py-4 text-sm font-bold shadow-lg shadow-zinc-900/10 whitespace-nowrap w-full md:w-auto text-center font-display">
                                    Get Started Now
                                </Link>
                                <div className="text-center text-xs text-zinc-500">Available on iOS & Android</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="border-t border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800">
                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="flex size-6 items-center justify-center rounded bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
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
