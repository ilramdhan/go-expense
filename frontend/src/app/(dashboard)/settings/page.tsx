"use client";

import { CategorySection } from "@/components/features/settings/CategorySection";
import { PreferencesSection } from "@/components/features/settings/PreferencesSection";
import { ProfileSection } from "@/components/features/settings/ProfileSection";
import { SecuritySection } from "@/components/features/settings/SecuritySection";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Tab = "profile" | "category" | "security" | "preferences";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<Tab>("profile");

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    Settings
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                    Manage your profile, preferences, and security settings.
                </p>
            </div>

            <div className="border-b border-zinc-200 dark:border-zinc-800">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab("profile")}
                        className={cn(
                            "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                            activeTab === "profile"
                                ? "border-primary text-primary"
                                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:border-zinc-300"
                        )}
                    >
                        Profile
                    </button>
                    <button
                        onClick={() => setActiveTab("category")}
                        className={cn(
                            "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                            activeTab === "category"
                                ? "border-primary text-primary"
                                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:border-zinc-300"
                        )}
                    >
                        Category
                    </button>
                    <button
                        onClick={() => setActiveTab("security")}
                        className={cn(
                            "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                            activeTab === "security"
                                ? "border-primary text-primary"
                                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:border-zinc-300"
                        )}
                    >
                        Security
                    </button>
                    <button
                        onClick={() => setActiveTab("preferences")}
                        className={cn(
                            "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                            activeTab === "preferences"
                                ? "border-primary text-primary"
                                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:border-zinc-300"
                        )}
                    >
                        Preferences
                    </button>
                </nav>
            </div>

            <div className="space-y-8">
                {activeTab === "profile" && <ProfileSection />}
                {activeTab === "category" && <CategorySection />}
                {activeTab === "security" && <SecuritySection />}
                {activeTab === "preferences" && <PreferencesSection />}
            </div>
        </div>
    );
}
