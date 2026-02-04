import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
    id: number;
    username: string;
    nombreCompleto: string;
    role: string | null; // Admin roles or 'Cliente'
    permissions?: string[]; // For admin
}

interface AuthState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
    userType: 'admin' | 'cliente' | null;
    login: (token: string, user: User, type: 'admin' | 'cliente') => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            isAuthenticated: false,
            userType: null,
            login: (token, user, type) => set({ token, user, isAuthenticated: true, userType: type }),
            logout: () => set({ token: null, user: null, isAuthenticated: false, userType: null }),
        }),
        {
            name: 'auth-storage',
        }
    )
);
