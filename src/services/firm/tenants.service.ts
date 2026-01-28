import { httpClient } from '../api/httpClient';
import type { CreateFirmDTO, Firm, UpdateFirmDTO } from '../../types/firm.types';

export const tenantsService = {
    async create(data: CreateFirmDTO): Promise<Firm> {
        const response = await httpClient.post<Firm>('/tenants', data);
        return response as unknown as Firm;
    },

    async getAll(): Promise<Firm[]> {
        const response = await httpClient.get<Firm[]>('/tenants');
        return response as unknown as Firm[];
    },

    async getById(id: string): Promise<Firm> {
        const response = await httpClient.get<Firm>(`/tenants/${id}`);
        return response as unknown as Firm;
    },

    async update(id: string, data: UpdateFirmDTO): Promise<Firm> {
        const response = await httpClient.put<Firm>(`/tenants/${id}`, data);
        return response as unknown as Firm;
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/tenants/${id}`);
    },
};
