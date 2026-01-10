"use client";

import { useAuth } from "@/contexts/AuthContext";
import { LandingButton } from "./button";

export function AuthNavButtons() {
    const { isAuthenticated, loading } = useAuth();

    // Show nothing while loading to prevent flash
    if (loading) {
        return (
            <div className="flex items-center gap-3">
                <div className="h-9 w-16 bg-zinc-100 dark:bg-zinc-800 rounded-lg animate-pulse" />
                <div className="h-9 w-24 bg-zinc-200 dark:bg-zinc-700 rounded-lg animate-pulse" />
            </div>
        );
    }

    if (isAuthenticated) {
        return (
            <LandingButton href="/dashboard" variant="primary">
                Dashboard
            </LandingButton>
        );
    }

    return (
        <>
            <LandingButton href="/login" variant="ghost">Sign In</LandingButton>
            <LandingButton href="/register" variant="primary">Get Started</LandingButton>
        </>
    );
}
