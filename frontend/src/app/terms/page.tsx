import Link from "next/link";

export default function TermsOfServicePage() {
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
                    <div className="mb-12 text-center md:text-left">
                        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 mb-6">
                            <span className="material-symbols-outlined mr-1 text-[16px] text-zinc-500">gavel</span>
                            Legal Documentation
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
                            Terms of Service
                        </h1>
                        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
                            Last updated: March 15, 2024. Please read these terms carefully before using our platform.
                        </p>
                    </div>
                    <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 shadow-sm">
                        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300">
                            <p className="lead text-xl text-zinc-800 dark:text-zinc-200 font-medium mb-8">
                                By accessing or using the Tracker application, you agree to be bound by these Terms of Service and all applicable laws and regulations.
                            </p>
                            <hr className="my-8 border-zinc-200 dark:border-zinc-800" />
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">1. Acceptance of Terms</h2>
                            <p className="mb-4">
                                Tracker Inc. (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) provides the Tracker expense management application (the &quot;Service&quot;) to you subject to the following Terms of Service. By creating an account or accessing the Service, you acknowledge that you have read, understood, and agree to be bound by these terms. If you do not agree with any part of these terms, you may not use the Service.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">2. User Accounts & Security</h2>
                            <p className="mb-4">
                                To access certain features of the Service, you must register for an account. You agree to:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-zinc-400">
                                <li>Provide accurate, current, and complete information during the registration process.</li>
                                <li>Maintain and promptly update your account information.</li>
                                <li>Maintain the security of your password and accept all risks of unauthorized access to your account.</li>
                                <li>Notify us immediately if you discover or suspect any security breaches related to the Service.</li>
                            </ul>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">3. Subscription and Billing</h2>
                            <p className="mb-4">
                                Some parts of the Service are billed on a subscription basis (&quot;Subscription(s)&quot;). You will be billed in advance on a recurring and periodic basis (&quot;Billing Cycle&quot;). Billing cycles are set either on a monthly or annual basis, depending on the type of subscription plan you select when purchasing a Subscription.
                            </p>
                            <p className="mb-8">
                                At the end of each Billing Cycle, your Subscription will automatically renew under the exact same conditions unless you cancel it or Tracker cancels it. You may cancel your Subscription renewal either through your online account management page or by contacting our customer support team.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">4. Data Privacy & Financial Data</h2>
                            <p className="mb-4">
                                Your privacy is critically important to us. Our <Link href="/privacy" className="text-primary hover:text-primary/80 underline decoration-primary/30 underline-offset-4">Privacy Policy</Link> explains how we collect, use, and protect your personal and financial information. By using the Service, you agree to the collection and use of information in accordance with our Privacy Policy.
                            </p>
                            <p className="mb-8">
                                We employ bank-grade security measures to protect your financial data. However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">5. Prohibited Uses</h2>
                            <p className="mb-4">
                                You may use the Service only for lawful purposes and in accordance with Terms. You agree not to use the Service:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-zinc-400">
                                <li>In any way that violates any applicable national or international law or regulation.</li>
                                <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.</li>
                                <li>To transmit, or procure the sending of, any advertising or promotional material, including any &quot;junk mail&quot;, &quot;chain letter,&quot; &quot;spam,&quot; or any other similar solicitation.</li>
                                <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity.</li>
                            </ul>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">6. Intellectual Property</h2>
                            <p className="mb-8">
                                The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of Tracker Inc. and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Tracker Inc.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">7. Termination</h2>
                            <p className="mb-8">
                                We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">8. Changes to Terms</h2>
                            <p className="mb-8">
                                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                            </p>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 mt-8">9. Contact Us</h2>
                            <p className="mb-4">
                                If you have any questions about these Terms, please contact us:
                            </p>
                            <div className="mt-6 flex flex-col sm:flex-row gap-4">
                                <Link href="#" className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700">
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-sm">
                                        <span className="material-symbols-outlined text-zinc-600 dark:text-zinc-400">mail</span>
                                    </span>
                                    <div>
                                        <div className="text-sm font-medium text-zinc-900 dark:text-white">Email Support</div>
                                        <div className="text-xs text-zinc-500">legal@tracker.app</div>
                                    </div>
                                </Link>
                                <Link href="#" className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700">
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-sm">
                                        <span className="material-symbols-outlined text-zinc-600 dark:text-zinc-400">chat</span>
                                    </span>
                                    <div>
                                        <div className="text-sm font-medium text-zinc-900 dark:text-white">Live Chat</div>
                                        <div className="text-xs text-zinc-500">Available Mon-Fri</div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-between items-center px-4">
                        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1 transition-colors">
                            <span className="material-symbols-outlined text-base">arrow_back</span>
                            Back to Home
                        </Link>
                        <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1 transition-colors">
                            Privacy Policy
                            <span className="material-symbols-outlined text-base">arrow_forward</span>
                        </Link>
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
