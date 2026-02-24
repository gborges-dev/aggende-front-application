import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../authStore';

const mockUser = {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    role: 'admin' as const,
    tenantId: 'tenant-1',
};

describe('authStore', () => {
    beforeEach(() => {
        useAuthStore.getState().logout();
    });

    it('should have initial state unauthenticated', () => {
        const state = useAuthStore.getState();
        expect(state.isAuthenticated).toBe(false);
        expect(state.user).toBeNull();
        expect(state.token).toBeNull();
    });

    it('should set user and token on setAuth', () => {
        useAuthStore.getState().setAuth(mockUser, 'jwt-token');

        const state = useAuthStore.getState();
        expect(state.isAuthenticated).toBe(true);
        expect(state.user).toEqual(mockUser);
        expect(state.token).toBe('jwt-token');
    });

    it('should clear state on logout', () => {
        useAuthStore.getState().setAuth(mockUser, 'jwt-token');
        useAuthStore.getState().logout();

        const state = useAuthStore.getState();
        expect(state.isAuthenticated).toBe(false);
        expect(state.user).toBeNull();
        expect(state.token).toBeNull();
    });
});
