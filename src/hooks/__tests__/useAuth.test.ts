import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useAuth } from '../useAuth';
import { authService } from '../../services/auth/auth.service';
import { useAuthStore } from '../../features/auth/authStore';

vi.mock('../../services/auth/auth.service');
vi.mock('../../features/auth/authStore', () => ({
    useAuthStore: vi.fn(),
}));

describe('useAuth', () => {
    const mockSetAuth = vi.fn();
    const mockStoreLogout = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useAuthStore).mockReturnValue({
            setAuth: mockSetAuth,
            logout: mockStoreLogout,
        } as any);
        localStorage.clear();
    });

    it('should return login, logout, isLoading and error', () => {
        const { result } = renderHook(() => useAuth());
        expect(result.current).toHaveProperty('login');
        expect(result.current).toHaveProperty('logout');
        expect(result.current).toHaveProperty('isLoading');
        expect(result.current).toHaveProperty('error');
        expect(typeof result.current.login).toBe('function');
        expect(typeof result.current.logout).toBe('function');
        expect(result.current.isLoading).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it('should call authService.login and setAuth on successful login', async () => {
        const authResponse = {
            token: 'token-123',
            user: {
                id: '1',
                name: 'User',
                email: 'user@example.com',
                role: 'customer' as const,
                tenantId: 't1',
            },
        };
        vi.mocked(authService.login).mockResolvedValue(authResponse);

        const { result } = renderHook(() => useAuth());

        await act(async () => {
            await result.current.login({ email: 'user@example.com', password: 'pass123' });
        });

        expect(authService.login).toHaveBeenCalledWith({ email: 'user@example.com', password: 'pass123' });
        expect(mockSetAuth).toHaveBeenCalledWith(authResponse.user, authResponse.token);
        expect(localStorage.getItem('@aggende:token')).toBe('token-123');
        expect(localStorage.getItem('@aggende:tenantId')).toBe('t1');
    });

    it('should set error and throw on login failure', async () => {
        vi.mocked(authService.login).mockRejectedValue({ response: { data: { message: 'Credenciais inválidas' } } });

        const { result } = renderHook(() => useAuth());

        await act(async () => {
            try {
                await result.current.login({ email: 'x@x.com', password: 'wrong' });
            } catch {
                // expected
            }
        });

        await waitFor(() => {
            expect(result.current.error).toBe('Credenciais inválidas');
        });
    });

    it('should clear storage and call store logout on logout', () => {
        localStorage.setItem('@aggende:token', 'x');
        localStorage.setItem('@aggende:tenantId', 'y');

        const { result } = renderHook(() => useAuth());

        act(() => {
            result.current.logout();
        });

        expect(mockStoreLogout).toHaveBeenCalled();
        expect(localStorage.getItem('@aggende:token')).toBeNull();
        expect(localStorage.getItem('@aggende:tenantId')).toBeNull();
    });
});
