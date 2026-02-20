import { httpClient } from '../api/httpClient';
import type { Provider, CreateProviderDTO, UpdateProviderDTO } from '../../types/provider.types';

export const professionalsService = {
    async getAll(): Promise<Provider[]> {
        const response = await httpClient.get<Provider[]>('/professionals');
        return response as unknown as Provider[];
    },

    async getById(id: string): Promise<Provider> {
        const response = await httpClient.get<Provider>(`/professionals/${id}`);
        return response as unknown as Provider;
    },

    async create(data: CreateProviderDTO): Promise<Provider> {
        const response = await httpClient.post<Provider>('/users', data);
        return response as unknown as Provider;
    },

    async update(id: string, data: UpdateProviderDTO): Promise<Provider> {
        const response = await httpClient.put<Provider>(`/users/${id}`, data);
        return response as unknown as Provider;
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/users/${id}`);
    }
};
