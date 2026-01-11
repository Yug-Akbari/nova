'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/utils/api';
import { AuthResponse, User } from '@/types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export const useAuth = () => {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    useEffect(() => {
        // Check if user is already authenticated
        const token = apiClient.getToken();
        if (token && apiClient.isAuthenticated()) {
            // Try to get user info from token or make API call
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                console.log('🔍 JWT Token Payload:', payload);
                
                setAuthState({
                    user: { 
                        email: payload.email, 
                        fullName: payload.fullName || payload.email,
                        createdAt: Date.now(),
                        servers: {},
                        role: payload.role || 'user',
                        isAdmin: payload.isAdmin || false,
                        permissions: payload.permissions || []
                    },
                    isAuthenticated: true,
                    isLoading: false,
                });
            } catch {
                // Invalid token
                apiClient.logout();
                setAuthState({
                    user: null,
                    isAuthenticated: false,
                    isLoading: false,
                });
            }
        } else {
            setAuthState({
                user: null,
                isAuthenticated: false,
                isLoading: false,
            });
        }
    }, []);

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            const response = await apiClient.login(email, password);

            if (response.success) {
                setAuthState({
                    user: response.user || { 
                        email, 
                        fullName: email,
                        createdAt: Date.now(),
                        servers: {},
                        role: 'user',
                        isAdmin: false,
                        permissions: []
                    },
                    isAuthenticated: true,
                    isLoading: false,
                });
                return { success: true };
            } else {
                return { success: false, error: response.error || 'Login failed' };
            }
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Login failed'
            };
        }
    };

    const register = async (
        email: string,
        password: string,
        fullName: string
    ): Promise<{ success: boolean; error?: string }> => {
        try {
            const response = await apiClient.register(email, password, fullName);

            if (response.success) {
                setAuthState({
                    user: response.user || { 
                        email, 
                        fullName,
                        createdAt: Date.now(),
                        servers: {},
                        role: 'user',
                        isAdmin: false,
                        permissions: []
                    },
                    isAuthenticated: true,
                    isLoading: false,
                });
                return { success: true };
            } else {
                return { success: false, error: response.error || 'Registration failed' };
            }
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Registration failed'
            };
        }
    };

    const logout = () => {
        apiClient.logout();
        setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
        });
    };

    return {
        ...authState,
        login,
        register,
        logout,
    };
};