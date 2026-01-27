import api from '../api/api';
import {
    type LoginParams,
    type AuthResponse,
    type RegisterUserDTO,
    type ConfirmAccountDTO,
    type ChangePasswordDTO,
    type User
} from '../../types/auth.types';

export const AuthService = {
    login: async (params: LoginParams): Promise<AuthResponse> => {
        // Mock validation for demo purposes
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network lag

        const identifier = params.email || params.username;

        if (identifier === 'gabriel@teste.com.br' && params.password === 'admin123') {
            return {
                token: 'mock-jwt-token-for-demo-aggende',
                user: {
                    id: '1',
                    name: 'Gabriel Silva',
                    email: 'gabriel@teste.com.br',
                    role: 'admin',
                    avatar: undefined
                },
            };
        }

        throw {
            response: {
                data: {
                    message: 'E-mail ou senha incorretos. Use gabriel@teste.com.br / admin123'
                }
            }
        };
    },

    register: async (data: RegisterUserDTO): Promise<User> => {
        const response = await api.post<User>('/auth/register', data);
        return response.data;
    },

    confirmAccount: async (data: ConfirmAccountDTO): Promise<void> => {
        await api.post('/auth/confirm-account', data);
    },

    validateToken: async (token: string): Promise<boolean> => {
        const response = await api.post<boolean>('/auth/validate-token', { token });
        return response.data;
    },

    changePassword: async (data: ChangePasswordDTO): Promise<void> => {
        await api.put('/auth/change-password', data);
    },
};
