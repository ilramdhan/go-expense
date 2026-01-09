"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { updateProfile } from "@/lib/api";

export function ProfileSection() {
    const { user, refreshUser } = useAuth();
    const { showToast } = useToast();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setSaving] = useState(false);

    useEffect(() => {
        if (user) {
            setFirstName(user.first_name || "");
            setLastName(user.last_name || "");
            setEmail(user.email || "");
        }
    }, [user]);

    const handleSave = async () => {
        setSaving(true);
        try {
            await updateProfile({
                first_name: firstName,
                last_name: lastName,
            });
            await refreshUser();
            showToast('success', 'Profile updated successfully');
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    const getInitials = () => {
        if (firstName && lastName) return firstName[0] + lastName[0];
        if (firstName) return firstName[0];
        if (user?.email) return user.email[0].toUpperCase();
        return "U";
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden transition-colors h-full">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Personal Information</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Update your photo and personal details.</p>
            </div>
            <div className="p-6 grid grid-cols-1 gap-8">
                <div className="flex items-center gap-6">
                    {user?.avatar_url ? (
                        <div
                            className="size-20 rounded-full bg-cover bg-center ring-4 ring-zinc-50 dark:ring-zinc-800/50"
                            style={{ backgroundImage: `url('${user.avatar_url}')` }}
                        />
                    ) : (
                        <div className="size-20 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold ring-4 ring-zinc-50 dark:ring-zinc-800/50">
                            {getInitials()}
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {user?.full_name || `${firstName} ${lastName}`.trim() || user?.email}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {user?.provider ? `Signed in with ${user.provider}` : 'Email account'}
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <Label>First name</Label>
                        <Input
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-3">
                        <Label>Last name</Label>
                        <Input
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-3 md:col-span-2">
                        <Label>Email address</Label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-3 text-zinc-400 text-[20px]">
                                mail
                            </span>
                            <Input
                                className="pl-10"
                                type="email"
                                value={email}
                                disabled
                            />
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Email cannot be changed
                        </p>
                    </div>
                </div>
            </div>
            <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3">
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 shadow-sm transition-all active:scale-95 disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </div>
    );
}
