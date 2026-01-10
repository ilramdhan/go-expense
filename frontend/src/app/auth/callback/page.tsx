"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { setAccessToken } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

function AuthCallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { refreshUser } = useAuth();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const handleAuth = async () => {
            const accessToken = searchParams.get("access_token");
            const errorParam = searchParams.get("error");

            if (errorParam) {
                setError(errorParam);
                return;
            }

            if (accessToken) {
                // Store the token
                setAccessToken(accessToken);
                // Set session cookie for middleware
                document.cookie = 'has_session=true; path=/; max-age=604800';
                // Refresh auth state before navigating
                await refreshUser();
                // Redirect to dashboard
                router.replace("/dashboard");
            } else {
                setError("No access token received");
            }
        };

        handleAuth();
    }, [searchParams, router, refreshUser]);

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f6f7f8] dark:bg-[#101922]">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Authentication Error</h1>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">{error}</p>
                    <a
                        href="/login"
                        className="text-primary hover:underline"
                    >
                        Return to Login
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f6f7f8] dark:bg-[#101922]">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-zinc-600 dark:text-zinc-400">Completing authentication...</p>
            </div>
        </div>
    );
}

export default function AuthCallbackPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#f6f7f8] dark:bg-[#101922]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
                </div>
            </div>
        }>
            <AuthCallbackContent />
        </Suspense>
    );
}
