import { httpClient } from '../api/httpClient';
import type { AuthResponse, LoginParams, RegisterUserDTO, User, ConfirmAccountDTO, ChangePasswordDTO } from '../../types/auth.types';

export const authService = {
    async login(params: LoginParams): Promise<AuthResponse> {
        const response = await httpClient.post<AuthResponse>('/auth/login', params);
        return response as unknown as AuthResponse;
    },

    async register(data: RegisterUserDTO): Promise<AuthResponse> {
        const response = await httpClient.post<AuthResponse>('/auth/register', data);
        return response as unknown as AuthResponse;
    },

    async me(): Promise<User> {
        const response = await httpClient.get<User>('/auth/me');
        return response as unknown as User;
    },

    async confirmAccount(data: ConfirmAccountDTO): Promise<void> {
        await httpClient.post('/auth/confirm-account', data);
    },

    async validateToken(token: string): Promise<boolean> {
        const response = await httpClient.post<boolean>('/auth/validate-token', { token });
        return response as unknown as boolean;
    },

    async changePassword(data: ChangePasswordDTO): Promise<void> {
        await httpClient.put('/auth/change-password', data);
    },
};
