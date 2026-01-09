"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register, getGoogleOAuthUrl, getGitHubOAuthUrl } from "@/lib/api";

export default function RegisterPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Validate passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        // Validate password length
        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        setLoading(true);

        try {
            await register({ email, password, full_name: fullName });
            // Set session cookie for middleware
            document.cookie = 'has_session=true; path=/; max-age=604800';
            router.push("/dashboard");
        } catch (err: unknown) {
            if (err && typeof err === 'object' && 'response' in err) {
                const axiosError = err as { response?: { data?: { message?: string } } };
                setError(axiosError.response?.data?.message || "Registration failed. Please try again.");
            } else {
                setError("Registration failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        window.location.href = getGoogleOAuthUrl();
    };

    const handleGitHubLogin = () => {
        window.location.href = getGitHubOAuthUrl();
    };

    return (
        <div className="bg-[#f6f7f8] dark:bg-[#101922] font-display min-h-screen flex flex-col items-center justify-center p-4">
            {/* Main Container */}
            <div className="w-full max-w-[480px] bg-white dark:bg-[#1a2632] rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#e7edf3] dark:border-[#2a3b4d] overflow-hidden">
                {/* Header / Logo Area */}
                <div className="px-8 pt-8 pb-2 flex justify-center">
                    <div className="flex items-center gap-2 text-[#0d141b] dark:text-white">
                        <div className="size-6 text-primary">
                            <svg
                                fill="currentColor"
                                viewBox="0 0 48 48"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    clipRule="evenodd"
                                    d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
                                    fill="currentColor"
                                    fillRule="evenodd"
                                ></path>
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">
                            ExpenseTracker
                        </h2>
                    </div>
                </div>
                {/* Page Heading */}
                <div className="px-8 pb-4 text-center">
                    <h1 className="text-[#0d141b] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] mb-2">
                        Create an account
                    </h1>
                    <p className="text-[#4c739a] dark:text-[#94a3b8] text-sm font-normal">
                        Join us and start managing your expenses today
                    </p>
                </div>
                {/* Form Area */}
                <div className="px-8 pb-8">
                    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}
                        {/* Full Name */}
                        <label className="flex flex-col w-full">
                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal pb-2">
                                Full Name
                            </span>
                            <input
                                className="flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white dark:bg-[#23303e] border border-[#cfdbe7] dark:border-[#3e4f61] focus:border-primary focus:ring-1 focus:ring-primary h-12 placeholder:text-[#94a3b8] px-4 text-sm font-normal leading-normal transition-colors"
                                placeholder="John Doe"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </label>
                        {/* Email */}
                        <label className="flex flex-col w-full">
                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal pb-2">
                                Email Address
                            </span>
                            <input
                                className="flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white dark:bg-[#23303e] border border-[#cfdbe7] dark:border-[#3e4f61] focus:border-primary focus:ring-1 focus:ring-primary h-12 placeholder:text-[#94a3b8] px-4 text-sm font-normal leading-normal transition-colors"
                                placeholder="name@example.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </label>
                        {/* Password */}
                        <label className="flex flex-col w-full">
                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal pb-2">
                                Password
                            </span>
                            <div className="relative flex w-full items-center rounded-lg">
                                <input
                                    className="flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white dark:bg-[#23303e] border border-[#cfdbe7] dark:border-[#3e4f61] focus:border-primary focus:ring-1 focus:ring-primary h-12 placeholder:text-[#94a3b8] pl-4 pr-10 text-sm font-normal leading-normal transition-colors"
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <div
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4c739a] dark:text-[#64748b] cursor-pointer hover:text-primary transition-colors"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? "visibility_off" : "visibility"}
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-[#94a3b8] mt-1">Must be at least 8 characters</p>
                        </label>
                        {/* Confirm Password */}
                        <label className="flex flex-col w-full">
                            <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium leading-normal pb-2">
                                Confirm Password
                            </span>
                            <div className="relative flex w-full items-center rounded-lg">
                                <input
                                    className="flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white dark:bg-[#23303e] border border-[#cfdbe7] dark:border-[#3e4f61] focus:border-primary focus:ring-1 focus:ring-primary h-12 placeholder:text-[#94a3b8] pl-4 pr-10 text-sm font-normal leading-normal transition-colors"
                                    placeholder="••••••••"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                                <div
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4c739a] dark:text-[#64748b] cursor-pointer hover:text-primary transition-colors"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showConfirmPassword ? "visibility_off" : "visibility"}
                                    </span>
                                </div>
                            </div>
                        </label>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] mt-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="truncate">{loading ? "Creating account..." : "Create Account"}</span>
                        </button>
                        {/* Divider */}
                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-[#e7edf3] dark:border-[#3e4f61]"></div>
                            <span className="flex-shrink mx-4 text-xs text-[#64748b] dark:text-[#94a3b8] font-medium">
                                Or continue with
                            </span>
                            <div className="flex-grow border-t border-[#e7edf3] dark:border-[#3e4f61]"></div>
                        </div>
                        {/* Social Buttons */}
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                className="flex items-center justify-center gap-2 h-10 rounded-lg border border-[#e7edf3] dark:border-[#3e4f61] bg-white dark:bg-[#23303e] hover:bg-[#f8fafc] dark:hover:bg-[#2d3b4b] transition-colors"
                                type="button"
                                onClick={handleGoogleLogin}
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium">
                                    Google
                                </span>
                            </button>
                            <button
                                className="flex items-center justify-center gap-2 h-10 rounded-lg border border-[#e7edf3] dark:border-[#3e4f61] bg-white dark:bg-[#23303e] hover:bg-[#f8fafc] dark:hover:bg-[#2d3b4b] transition-colors"
                                type="button"
                                onClick={handleGitHubLogin}
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <span className="text-[#0d141b] dark:text-[#e2e8f0] text-sm font-medium">
                                    GitHub
                                </span>
                            </button>
                        </div>
                        {/* Sign In Link */}
                        <div className="text-center mt-2">
                            <p className="text-[#4c739a] dark:text-[#94a3b8] text-sm font-normal">
                                Already have an account?{" "}
                                <Link
                                    className="text-primary font-bold hover:underline ml-1"
                                    href="/login"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
            {/* Simple Footer for Context */}
            <div className="mt-8 text-center px-4">
                <p className="text-[#94a3b8] text-xs">
                    © 2024 ExpenseTracker. Secure and private.
                </p>
            </div>
        </div>
    );
}
