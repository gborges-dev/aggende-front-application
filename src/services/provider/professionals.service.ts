import { httpClient } from '../api/httpClient';
import type { Provider, CreateProviderDTO } from '../../types/provider.types';

// Assuming UpdateProviderDTO works similarly or using Partial<CreateProviderDTO>
type UpdateProviderDTO = Partial<CreateProviderDTO>;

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
        const response = await httpClient.post<Provider>('/professionals', data);
        return response as unknown as Provider;
    },

    // Additional methods based on generic User/REST patterns if needed
    async update(id: string, data: UpdateProviderDTO): Promise<Provider> {
        const response = await httpClient.put<Provider>(`/professionals/${id}`, data);
        return response as unknown as Provider;
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/professionals/${id}`);
    }
};
