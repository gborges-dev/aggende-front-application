import { httpClient } from '../api/httpClient';
import type { Customer } from '../../types/customer.types';

export const clientsService = {
    async getAll(): Promise<Customer[]> {
        const response = await httpClient.get<Customer[]>('/clients');
        return response as unknown as Customer[];
    },

    async getById(id: string): Promise<Customer> {
        const response = await httpClient.get<Customer>(`/clients/${id}`);
        return response as unknown as Customer;
    },
};
