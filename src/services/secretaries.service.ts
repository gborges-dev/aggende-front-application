import { httpClient } from './api/httpClient';
import type { User } from '../types/auth.types'; // Reuse User type for now

export const secretariesService = {
    async getAll(): Promise<User[]> {
        const { data } = await httpClient.get<User[]>('/secretaries');
        return data;
    },

    async getById(id: string): Promise<User> {
        const { data } = await httpClient.get<User>(`/secretaries/${id}`);
        return data;
    },
};
