"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { useToast } from "@/contexts/ToastContext";
import { useAuth } from "@/contexts/AuthContext";
import { changePassword } from "@/lib/api";

export function SecuritySection() {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const { user, logout } = useAuth();

    const handleChangePassword = async () => {
        if (!oldPassword || !newPassword || !confirmPassword) {
            showToast('error', 'Please fill in all password fields');
            return;
        }

        if (newPassword.length < 8) {
            showToast('error', 'New password must be at least 8 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast('error', 'New passwords do not match');
            return;
        }

        setLoading(true);
        try {
            await changePassword({
                old_password: oldPassword,
                new_password: newPassword,
            });
            showToast('success', 'Password changed successfully');
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (error) {
            console.error(error);
            showToast('error', 'Failed to change password. Please check your current password.');
        } finally {
            setLoading(false);
        }
    };

    const isOAuthUser = user?.provider && user.provider !== 'email';

    return (
        <div className="space-y-8">
            {/* Password Section */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden transition-colors">
                <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Password</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Update your password to keep your account secure.</p>
                </div>
                {isOAuthUser ? (
                    <div className="p-6">
                        <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                            <span className="material-symbols-outlined text-2xl">lock</span>
                            <div>
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                    Signed in with {user?.provider?.charAt(0).toUpperCase()}{user?.provider?.slice(1)}
                                </p>
                                <p className="text-xs">Password management is handled by your OAuth provider.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="p-6 grid grid-cols-1 gap-6 max-w-2xl">
                        <div className="space-y-1.5">
                            <Label>Current Password</Label>
                            <Input
                                placeholder="••••••••"
                                type="password"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label>New Password</Label>
                            <Input
                                placeholder="••••••••"
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <p className="text-xs text-zinc-400">Must be at least 8 characters.</p>
                        </div>
                        <div className="space-y-1.5">
                            <Label>Confirm New Password</Label>
                            <Input
                                placeholder="••••••••"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center justify-between pt-2">
                            <button
                                onClick={handleChangePassword}
                                disabled={loading}
                                className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 shadow-sm transition-all active:scale-95 disabled:opacity-50"
                            >
                                {loading ? "Updating..." : "Change Password"}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Logout Section */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-soft overflow-hidden transition-colors">
                <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Session</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Manage your current session.</p>
                </div>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Sign out of your account</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">You will need to sign in again to access your account.</p>
                    </div>
                    <button
                        onClick={logout}
                        className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 shadow-sm transition-all active:scale-95"
                    >
                        <span className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">logout</span>
                            Sign Out
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
