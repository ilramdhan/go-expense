"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
    User,
    getCurrentUser,
    logout as apiLogout,
    getAccessToken,
    clearAccessToken,
    initializeCategories
} from '@/lib/api';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const refreshUser = useCallback(async () => {
        const token = getAccessToken();
        if (!token) {
            setUser(null);
            setLoading(false);
            // Clear session cookie
            document.cookie = 'has_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            return;
        }

        try {
            const userData = await getCurrentUser();
            setUser(userData);
            // Set session cookie for middleware
            document.cookie = 'has_session=true; path=/; max-age=604800'; // 7 days

            // Initialize categories for new users
            try {
                await initializeCategories();
            } catch {
                // Ignore - categories might already exist
            }
        } catch (error) {
            console.error('Failed to fetch user:', error);
            clearAccessToken();
            setUser(null);
            document.cookie = 'has_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshUser();
    }, [refreshUser]);

    const logout = async () => {
        try {
            await apiLogout();
        } catch {
            // Ignore errors
        }
        setUser(null);
        clearAccessToken();
        document.cookie = 'has_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        // Use hard redirect to fully clear any cached state
        window.location.href = '/';
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
