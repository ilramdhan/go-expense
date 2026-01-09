import Link from "next/link";

export default function AboutPage() {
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
                        <Link href="/pricing" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-zinc-900 dark:text-white transition-colors">About</Link>
                        <Link href="/careers" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors">Careers</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Sign In</Link>
                        <Link href="/careers" className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 rounded-lg px-6 py-3 text-sm font-bold transition-colors shadow-lg shadow-zinc-900/10">
                            Join the Team
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 py-12 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 lg:col-span-2 shadow-sm min-h-[360px] flex flex-col justify-center">
                            <div className="relative z-10 flex flex-col items-start gap-6">
                                <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                    <span className="material-symbols-outlined mr-1 text-[16px] text-primary">flag</span>
                                    Our Mission
                                </div>
                                <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
                                    Empowering clarity in a complex financial world.
                                </h1>
                                <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed">
                                    We believe personal finance shouldn&apos;t be a chore. We&apos;re building the operating system for your money—private, fast, and beautifully simple.
                                </p>
                            </div>
                            <div className="absolute right-0 top-0 h-full w-full md:w-2/3 opacity-20 pointer-events-none mix-blend-multiply dark:mix-blend-overlay">
                                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white to-white dark:via-zinc-900 dark:to-zinc-900 z-10"></div>
                                <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcPPpZTytga02-IcuC6vmeOoKiFUMCRjFgV04x_-pRoB3yeUJtkONLTu3hN-8JlgUT6KoZUs_0V2Fz-QTLFEnrxM9aD5ub4B8eHH5g4Nts05FEOBQnL7WMQ2qtHkYuFNdfqXwvXfiIQ3JVQOHSAB5PM3MtJTrbXNjRicAmlfpxTNSuvB_xjKY_h13wWFkrnkL2fmhXzbG5oIw9UbZOEm7ha69i4M2ZK2nS-_ugs3zm3fSpLNScaEspMhUGaAMRmr_kwzlcJXdI_94')" }}></div>
                            </div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-8 col-span-1 shadow-sm flex flex-col justify-between min-h-[300px]">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>
                            <div>
                                <div className="size-10 rounded-full bg-zinc-800 flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-white">public</span>
                                </div>
                                <h3 className="text-xl font-medium text-zinc-400 mb-1">Global Impact</h3>
                                <p className="text-sm text-zinc-500">Helping users worldwide.</p>
                            </div>
                            <div className="mt-8">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-bold tracking-tight">142</span>
                                    <span className="text-xl text-primary font-bold">+</span>
                                </div>
                                <p className="text-zinc-400 mt-2">Countries supported</p>
                                <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-6 overflow-hidden">
                                    <div className="bg-primary h-full w-3/4 rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 row-span-2 shadow-sm">
                            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">Our Values</h3>
                            <div className="flex flex-col gap-8">
                                <div className="flex gap-4 group">
                                    <div className="size-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">shield_lock</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white">Privacy First</h4>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Your financial data is yours. We don&apos;t sell it, share it, or peek at it. End-to-end encrypted.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 group">
                                    <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">bolt</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white">Speed Matters</h4>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Finance apps shouldn&apos;t lag. We optimize every millisecond for a seamless experience.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 group">
                                    <div className="size-10 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-amber-600 dark:text-amber-400">palette</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white">Radical Simplicity</h4>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">We remove the clutter so you can focus on what matters: your financial health.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 shadow-sm">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">The Origin Story</h3>
                                    <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        <p>
                                            Tracker began in 2023 with a simple frustration: existing expense managers were either too complex, ugly, or riddled with ads.
                                        </p>
                                        <p>
                                            We started as a side project to track our own coffee habits. What began as a simple spreadsheet script evolved into the robust, design-driven platform you see today. We are a small team of designers and engineers obsessed with quality.
                                        </p>
                                    </div>
                                    <div className="mt-8 flex items-center gap-4">
                                        <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Est. 2023</span>
                                        <div className="h-px bg-zinc-300 dark:bg-zinc-700 w-12"></div>
                                        <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">San Francisco, CA</span>
                                    </div>
                                </div>
                                <div className="hidden md:flex flex-col gap-3 w-48 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
                                    <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm rotate-3">
                                        <div className="h-2 w-12 bg-zinc-200 dark:bg-zinc-700 rounded mb-2"></div>
                                        <div className="h-2 w-24 bg-zinc-100 dark:bg-zinc-800 rounded"></div>
                                    </div>
                                    <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm -rotate-2">
                                        <div className="h-2 w-16 bg-zinc-200 dark:bg-zinc-700 rounded mb-2"></div>
                                        <div className="h-2 w-20 bg-zinc-100 dark:bg-zinc-800 rounded"></div>
                                    </div>
                                    <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm rotate-1">
                                        <div className="h-2 w-10 bg-zinc-200 dark:bg-zinc-700 rounded mb-2"></div>
                                        <div className="h-2 w-28 bg-zinc-100 dark:bg-zinc-800 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 lg:col-span-3 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                                <div>
                                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">Meet the Builders</h2>
                                    <p className="text-zinc-500 dark:text-zinc-400 mt-2">The diverse team behind the pixels.</p>
                                </div>
                                <Link href="#" className="group flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                                    Join the team
                                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="group relative bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-primary/30">
                                    <div className="aspect-square overflow-hidden rounded-xl mb-4 bg-zinc-200">
                                        <img alt="Sarah J." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3cveiE1hze1YIXM1PViBJdY7ebGpCzzMvuQYfpSJoz-ycSUr4bAbkwNSsMKIGQ7UcfXNU882kVdpxtzD_hfalcGVC-ZmChE1ZBz0m27vV8UGdAT_anrAGFZxh4ssTqqcvkZJQtEuD9xeS-wH4XloM1HJESSt-0tdBwXUNAoW0TOueRe6E3hQiJcriVgZLk-MCVBquLg87SJg0v0VcEEZXX_5mH8GcC-s9rGRQOfc1E1RxZtaotgwL0dJ_aHtA6BG-VDJLTiEWK3g" />
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">Sarah Jenkins</h4>
                                    <p className="text-xs font-medium text-primary mb-1">Co-Founder & CEO</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Visionary leader with a passion for minimalistic design.</p>
                                </div>
                                <div className="group relative bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-primary/30">
                                    <div className="aspect-square overflow-hidden rounded-xl mb-4 bg-zinc-200">
                                        <img alt="Michael C." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_WPK2JBwQ6YjA3TkRY7sm-CXOyjr_orkWySeUwlRCfDPBRjjlMOfj6vzaoigsu38gqtSYJPjiUjyP19xSMfdXZ0laIhaEhVDGfe2VgMm7U9uk9opLIuaEdQxwhat9hIMtbttKU2mhFvCaZKUV9FG9p93fBUlQPQSJzfvrX_cvoqaSwbBxcgIqQLCGOHZhJNKUK-o5Qqrhfw6oej_K7ZRbwmmT1FzxVbfJW6zGftXqWvVpAMvCfDfMaNRhoUYKPSnK2e1RFfcRqWs" />
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">Michael Chen</h4>
                                    <p className="text-xs font-medium text-primary mb-1">CTO</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Full-stack wizard ensuring 99.99% uptime and security.</p>
                                </div>
                                <div className="group relative bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-primary/30">
                                    <div className="aspect-square overflow-hidden rounded-xl mb-4 bg-zinc-200">
                                        <img alt="Jessica L." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgqaWjnE7g3qHeQyGYDPiTOFvAHQgFxyT_5384SS7lJFKn8Mn79SEV5wbdxlR6-21ZVFhxRxnfffb8_wpYIkMBAtlxf0-oxMnn-IhDqUAzB3tXXmfPB6cBlknfWro7OTT3g8bZrYZIdqqJn1m7Hv45wnZ2UyShn0xtpT6tMtphbqgkLvkeXLfkEMs_fjUfMx86GNAKMDuiXsBNaSTzzB7IRkVHxOzyIBk3e1jJAfjKEyzG5ci_MJM_NB3xfOmSPEgldZYbZrNWPqo" />
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">Jessica Lee</h4>
                                    <p className="text-xs font-medium text-primary mb-1">Head of Product</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Turning complex user needs into simple features.</p>
                                </div>
                                <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl p-4 border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col justify-center items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                                    <div className="size-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-zinc-400">add</span>
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">You?</h4>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">We are looking for talented designers and engineers.</p>
                                    <span className="mt-4 text-xs font-bold text-primary">View Openings</span>
                                </div>
                            </div>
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
