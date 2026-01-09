import Link from "next/link";

export default function CareersPage() {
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
                        <Link href="/pricing" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">About</Link>
                        <Link href="/careers" className="text-sm font-medium text-zinc-900 dark:text-white transition-colors">Careers</Link>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
                        <div className="bento-card group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 shadow-sm min-h-[400px] flex flex-col justify-center">
                            <div className="absolute inset-0 pattern-dots opacity-50 mask-image-gradient"></div>
                            <div className="relative z-10 flex flex-col items-start gap-6 max-w-xl">
                                <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                    <span className="material-symbols-outlined mr-1 text-[16px] text-primary">rocket_launch</span>
                                    We are hiring
                                </div>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
                                    Join the mission to clarify finance.
                                </h1>
                                <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                                    We are building the operating system for personal finance. Join a team of obsessive builders crafting the next generation of clarity tools.
                                </p>
                                <div className="flex gap-4 pt-2">
                                    <Link href="#open-positions" className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 rounded-lg px-6 py-3 text-sm font-bold transition-colors shadow-lg shadow-zinc-900/10">
                                        View Open Roles
                                    </Link>
                                </div>
                            </div>
                            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-900 text-white border border-zinc-800 p-8 col-span-1 shadow-sm flex flex-col justify-between min-h-[300px]">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>
                            <div>
                                <div className="size-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-white">public</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Remote-First</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    We hire the best talent regardless of location. Work from home, a co-working space, or a beach in Bali.
                                </p>
                            </div>
                            <div className="mt-8 relative h-32 w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 group">
                                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                    <span className="material-symbols-outlined text-[80px]">map</span>
                                </div>
                                <div className="absolute top-1/2 left-1/3 size-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_var(--tw-shadow-color)] shadow-primary"></div>
                                <div className="absolute top-1/4 right-1/4 size-2 bg-emerald-500 rounded-full animate-pulse delay-75 shadow-[0_0_10px_var(--tw-shadow-color)] shadow-emerald-500"></div>
                                <div className="absolute bottom-1/3 left-1/2 size-2 bg-blue-500 rounded-full animate-pulse delay-150 shadow-[0_0_10px_var(--tw-shadow-color)] shadow-blue-500"></div>
                            </div>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 shadow-sm">
                            <div className="size-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">spa</span>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Wellness Stipend</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                $200 monthly allowance for gym memberships, therapy, or whatever keeps you healthy.
                            </p>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 shadow-sm">
                            <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">monitoring</span>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Competitive Equity</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                Every employee is an owner. We offer meaningful stock options with a 10-year exercise window.
                            </p>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 col-span-1 shadow-sm">
                            <div className="size-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">laptop_mac</span>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Home Office</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                $2,000 setup budget for your desk, chair, and top-tier hardware (MacBook Pro or similar).
                            </p>
                        </div>

                        <div className="bento-card relative overflow-hidden rounded-3xl bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 col-span-1 md:col-span-2 lg:col-span-3 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                                <div>
                                    <h2 id="open-positions" className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">Open Positions</h2>
                                    <p className="text-zinc-500 dark:text-zinc-400 mt-2">Find your place in our team.</p>
                                </div>
                                <div className="hidden md:block">
                                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">3 Roles Available</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Link href="#" className="group relative bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 hover:border-primary/50 transition-all hover:shadow-md flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="size-10 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center border border-zinc-100 dark:border-zinc-700">
                                                <span className="material-symbols-outlined text-zinc-500">design_services</span>
                                            </div>
                                            <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                Remote
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Senior Product Designer</h4>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                                            Lead the design system and craft intuitive interfaces for our core banking features. We value clarity over flashiness.
                                        </p>
                                    </div>
                                    <div className="mt-6 flex items-center text-xs font-bold text-zinc-900 dark:text-white group-hover:text-primary transition-colors">
                                        Apply Now <span className="material-symbols-outlined text-[16px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </div>
                                </Link>
                                <Link href="#" className="group relative bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 hover:border-primary/50 transition-all hover:shadow-md flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="size-10 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center border border-zinc-100 dark:border-zinc-700">
                                                <span className="material-symbols-outlined text-zinc-500">terminal</span>
                                            </div>
                                            <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                Remote
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Backend Engineer</h4>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                                            Scale our Go microservices and optimize database queries. You&apos;ll work on high-availability systems processing millions of transactions.
                                        </p>
                                    </div>
                                    <div className="mt-6 flex items-center text-xs font-bold text-zinc-900 dark:text-white group-hover:text-primary transition-colors">
                                        Apply Now <span className="material-symbols-outlined text-[16px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </div>
                                </Link>
                                <Link href="#" className="group relative bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 hover:border-primary/50 transition-all hover:shadow-md flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="size-10 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center border border-zinc-100 dark:border-zinc-700">
                                                <span className="material-symbols-outlined text-zinc-500">trending_up</span>
                                            </div>
                                            <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                NYC / Remote
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Growth Marketer</h4>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                                            Drive user acquisition strategies and manage performance marketing channels. Help us reach the next 1M users.
                                        </p>
                                    </div>
                                    <div className="mt-6 flex items-center text-xs font-bold text-zinc-900 dark:text-white group-hover:text-primary transition-colors">
                                        Apply Now <span className="material-symbols-outlined text-[16px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </div>
                                </Link>
                            </div>
                            <div className="mt-8 flex justify-center border-t border-zinc-200 dark:border-zinc-700 pt-6">
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">Don&apos;t see your role? <Link href="#" className="text-primary hover:underline font-medium">Email us your resume</Link> and we&apos;ll keep you on file.</p>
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
