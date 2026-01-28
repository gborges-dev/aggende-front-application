import { useState } from 'react';
import { authService } from '../services/auth/auth.service';
import { useAuthStore } from '../features/auth/authStore';
import { type LoginParams } from '../types/auth.types';

export const useAuth = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { setAuth, logout: storeLogout } = useAuthStore();

    const logout = () => {
        storeLogout();
        localStorage.removeItem('@aggende:token');
        localStorage.removeItem('@aggende:tenantId');
    };

    const login = async (params: LoginParams) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await authService.login(params);
            setAuth(response.user, response.token);
            localStorage.setItem('@aggende:token', response.token);
            localStorage.setItem('@aggende:tenantId', '905f08e3-90fc-472d-be80-404d0b98fea5');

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
