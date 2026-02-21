import { httpClient } from '../api/httpClient';
import type { Customer, CreateCustomerDTO, UpdateCustomerDTO } from '../../types/customer.types';

export const clientsService = {
    async getAll(): Promise<Customer[]> {
        const response = await httpClient.get<Customer[]>('/clients');
        return response as unknown as Customer[];
    },

    async getById(id: string): Promise<Customer> {
        const response = await httpClient.get<Customer>(`/clients/${id}`);
        return response as unknown as Customer;
    },

    async create(data: CreateCustomerDTO): Promise<Customer> {
        const response = await httpClient.post<Customer>('/users', data);
        return response as unknown as Customer;
    },

    async update(id: string, data: UpdateCustomerDTO): Promise<Customer> {
        const response = await httpClient.put<Customer>(`/users/${id}`, data);
        return response as unknown as Customer;
    },

    async search(query: string): Promise<Customer[]> {
        const response = await httpClient.get<Customer[]>('/clients', {
            params: { search: query }
        });
        return response as unknown as Customer[];
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/users/${id}`);
    },
};
