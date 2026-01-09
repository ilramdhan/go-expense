import Link from "next/link";

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white overflow-x-hidden min-h-screen flex flex-col font-display">
            <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 transition-transform group-hover:scale-95">
                                <span className="material-symbols-outlined text-xl">pie_chart</span>
                            </div>
                            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">Tracker</span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Home</Link>
                        <Link href="/features" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Pricing</Link>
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
            <main className="flex-1 py-12 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-10">
                        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 mb-6 shadow-sm">
                            <span className="material-symbols-outlined mr-1 text-[16px] text-zinc-500">verified_user</span>
                            Last updated: October 24, 2024
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-950 dark:text-white mb-6">
                            Privacy Policy
                        </h1>
                        <p className="text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed">
                            At Tracker, we believe privacy is a fundamental human right. This document details how we handle your financial data with the utmost security and transparency.
                        </p>
                    </div>
                    <div className="prose-custom text-zinc-600 dark:text-zinc-300">
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 shadow-sm mb-8">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 !mt-0">1. Information We Collect</h2>
                            <p className="mb-4">We collect information to provide better services to all our users. The types of information we collect include:</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700/50">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <span className="material-symbols-outlined text-sm">badge</span>
                                        </div>
                                        <h3 className="!my-0 text-base font-bold text-zinc-900 dark:text-white">Account Information</h3>
                                    </div>
                                    <p className="text-sm !my-2">Your name, email address, and password used to create your account.</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700/50">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="size-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                            <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
                                        </div>
                                        <h3 className="!my-0 text-base font-bold text-zinc-900 dark:text-white">Financial Data</h3>
                                    </div>
                                    <p className="text-sm !my-2">Transaction history, account balances, and budget categories you input.</p>
                                </div>
                            </div>
                            <p className="mb-8">We do not sell your personal data to third parties. Your financial data is yours alone.</p>

                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">2. How We Use Information</h2>
                            <p className="mb-4">We use the information we collect from all our services to provide, maintain, protect and improve them, to develop new ones, and to protect Tracker and our users.</p>
                            <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-zinc-400">
                                <li><strong>Provide our services:</strong> To process your transactions and maintain your expense records.</li>
                                <li><strong>Improve user experience:</strong> To understand how people use our services so we can make them better.</li>
                                <li><strong>Communication:</strong> To send you updates, security alerts, and support messages.</li>
                            </ul>

                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">3. Data Security</h2>
                            <p className="mb-4">We work hard to protect Tracker and our users from unauthorized access to or unauthorized alteration, disclosure or destruction of information we hold.</p>
                            <div className="my-6 p-6 rounded-xl bg-zinc-900 text-white dark:bg-zinc-950 border border-zinc-800">
                                <div className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-emerald-500 mt-1">lock</span>
                                    <div>
                                        <h4 className="font-bold mb-1">Bank-Level Encryption</h4>
                                        <p className="text-sm text-zinc-400 !my-0">All sensitive data is encrypted at rest using AES-256 and in transit using TLS 1.3. We employ strict access controls and regular security audits.</p>
                                    </div>
                                </div>
                            </div>

                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">4. User Rights</h2>
                            <p className="mb-8">You have the right to request access to, correction of, or deletion of your personal data. You can manage your information directly within the application settings or by contacting our support team.</p>

                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">5. Changes to This Policy</h2>
                            <p className="mb-8">Our Privacy Policy may change from time to time. We will not reduce your rights under this Privacy Policy without your explicit consent. We will post any privacy policy changes on this page and, if the changes are significant, we will provide a more prominent notice.</p>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white !mt-0 !mb-1">Questions about privacy?</h3>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400 !my-0">Our dedicated Data Protection Officer is here to help.</p>
                            </div>
                            <Link href="mailto:privacy@tracker.app" className="inline-flex items-center justify-center rounded-lg bg-white dark:bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-white shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">
                                <span className="material-symbols-outlined mr-2 text-base">mail</span>
                                Contact Privacy Team
                            </Link>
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
