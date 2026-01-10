import Link from "next/link";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingFooter } from "@/components/landing/footer";
import { LandingButton } from "@/components/landing/button";
import { LandingCard } from "@/components/landing/card";
import { SectionTitle } from "@/components/landing/typography";

export default function AboutPage() {
    return (
        <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white overflow-x-hidden min-h-screen flex flex-col font-display">
            <LandingNavbar>
                <LandingButton href="/login" variant="ghost">Sign In</LandingButton>
                <LandingButton href="/register" variant="primary">Get Started</LandingButton>
            </LandingNavbar>

            <main className="flex-1 py-12 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
                        {/* 1. Mission */}

                        <LandingCard className="col-span-1 md:col-span-2 shadow-sm min-h-[400px] flex flex-col justify-center p-8 md:p-12">
                            <div className="absolute inset-0 pattern-dots opacity-50 mask-image-gradient"></div>
                            <div className="relative z-10 flex flex-col items-start gap-6 max-w-xl">
                                <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                    <span className="material-symbols-outlined mr-1 text-[16px] text-primary">flag</span>
                                    Our Mission
                                </div>
                                <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-900 dark:text-white">
                                    Empowering clarity in a complex financial world.
                                </h1>
                                <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                                    We believe personal finance shouldn&apos;t be a chore. We&apos;re building the operating system for your money—private, fast, and beautifully simple.
                                </p>
                            </div>
                            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
                        </LandingCard>

                        {/* 2. Global Impact */}
                        <LandingCard className="col-span-1 min-h-[300px] bg-zinc-950 text-white border-zinc-800 p-8 flex flex-col justify-between">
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
                        </LandingCard>

                        {/* 3. Our Values */}
                        <LandingCard className="col-span-1 row-span-2 p-8">
                            <SectionTitle className="mb-8 font-bold">Our Values</SectionTitle>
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
                        </LandingCard>

                        {/* 4. Origin Story */}
                        <LandingCard className="col-span-1 md:col-span-2 row-span-2 p-8 bg-zinc-50 dark:bg-zinc-800/50">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <SectionTitle className="mb-8 font-bold">Origin Story</SectionTitle>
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
                                    {/* Abstract cards */}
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
                        </LandingCard>

                        {/* 5. Team */}
                        <LandingCard className="col-span-1 md:col-span-2 lg:col-span-3 p-8 md:p-12">
                            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                                <div>
                                    <SectionTitle>Meet the Builders</SectionTitle>
                                    <p className="text-zinc-500 dark:text-zinc-400 mt-2">The diverse team behind the pixels.</p>
                                </div>
                                <Link href="#" className="group flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                                    Join the team
                                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                                {/* Team Members */}
                                <div className="group relative bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-primary/30">
                                    <div className="aspect-square overflow-hidden rounded-xl mb-4 bg-zinc-200">
                                        <img alt="Ilham Ramadhan" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src="/profile/ilham-ramadhan.jpg" />
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">Ilham Ramadhan</h4>
                                    <p className="text-xs font-medium text-primary mb-1">Founder & CEO</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Founder Extended Synaptic (XYN) and Fullstack Engineer</p>
                                </div>
                                <div className="group relative bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-primary/30">
                                    <div className="aspect-square overflow-hidden rounded-xl mb-4 bg-zinc-200">
                                        <img alt="Meilinda Stephani R." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src="/profile/meilinda-stephani-r.jpg" />
                                    </div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white">Meilinda Stephani R.</h4>
                                    <p className="text-xs font-medium text-primary mb-1">Business System Analyst</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Business System Analyst at Extended Synaptic (XYN)</p>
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
                        </LandingCard>
                    </div>
                </div>
            </main>
            <LandingFooter />
        </div>
    );
}
