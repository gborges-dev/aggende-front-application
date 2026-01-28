import { httpClient } from './api/httpClient';
import type { User } from '../types/auth.types';

// Extend User for Create/Update DTOs if needed, or use generic
export interface CreateUserRequest {
    name: string;
    email: string;
    role: 'CLIENT' | 'PROFESSIONAL' | 'SECRETARY'; // Matching prompt requirements
    password?: string;
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> { }

export const usersService = {
    async create(data: CreateUserRequest): Promise<User> {
        const response = await httpClient.post<User>('/users', data);
        return response as unknown as User;
    },

    async getAll(): Promise<User[]> {
        const response = await httpClient.get<User[]>('/users');
        return response as unknown as User[];
    },

    async getById(id: string): Promise<User> {
        const response = await httpClient.get<User>(`/users/${id}`);
        return response as unknown as User;
    },

    async update(id: string, data: UpdateUserRequest): Promise<User> {
        const response = await httpClient.put<User>(`/users/${id}`, data);
        return response as unknown as User;
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/users/${id}`);
    },
};
