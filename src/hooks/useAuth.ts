import { useState } from 'react';
import { AuthService } from '../services/auth/authService';
import { useAuthStore } from '../features/auth/authStore';
import { type LoginParams } from '../types/auth.types';

export const useAuth = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { setAuth, logout } = useAuthStore();

    const login = async (params: LoginParams) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await AuthService.login(params);
            setAuth(response.user, response.token);
            return response;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao realizar login. Tente novamente.';
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        login,
        logout,
        isLoading,
        error,
    };
};
