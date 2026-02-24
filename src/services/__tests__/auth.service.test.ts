import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from '../auth/auth.service';
import { httpClient } from '../api/httpClient';

// Mock httpClient
vi.mock('../api/httpClient', () => ({
    httpClient: {
        post: vi.fn(),
        get: vi.fn(),
    },
}));

describe('AuthService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should login successfully', async () => {
        const mockResponse = {
            data: {
                token: 'mock-token',
                user: { id: '1', name: 'Test User', email: 'test@example.com', role: 'customer' },
            },
        };

        (httpClient.post as any).mockResolvedValue(mockResponse.data);

        const result = await authService.login({ email: 'test@example.com', password: 'password' });

        expect(httpClient.post).toHaveBeenCalledWith('/auth/login', { email: 'test@example.com', password: 'password' });
        expect(result).toEqual(mockResponse.data);
    });

    it('should register successfully', async () => {
        const mockResponse = {
            data: {
                token: 'mock-token',
                user: { id: '1', name: 'Test User', email: 'test@example.com', role: 'customer', tenantId: 't1' },
            },
        };

        (httpClient.post as any).mockResolvedValue(mockResponse.data);

        const registerData = {
            name: 'Test User',
            email: 'test@example.com',
            role: 'customer' as const,
            password: 'password'
        };

        const result = await authService.register(registerData);
        expect(httpClient.post).toHaveBeenCalledWith('/auth/register', registerData);
        expect(result).toEqual(mockResponse.data);
    });

    it('should get current user (me)', async () => {
        const mockUser = { id: '1', name: 'User', email: 'u@example.com', role: 'customer' as const, tenantId: 't1' };
        (httpClient.get as any).mockResolvedValue(mockUser);

        const result = await authService.me();
        expect(httpClient.get).toHaveBeenCalledWith('/auth/me');
        expect(result).toEqual(mockUser);
    });

    it('should validate token', async () => {
        (httpClient.post as any).mockResolvedValue(true);
        const result = await authService.validateToken('some-token');
        expect(httpClient.post).toHaveBeenCalledWith('/auth/validate-token', { token: 'some-token' });
        expect(result).toBe(true);
    });
});
