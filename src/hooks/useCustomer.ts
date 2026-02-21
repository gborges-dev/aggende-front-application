import { useState, useCallback } from 'react';
import type { Customer, CreateCustomerDTO, UpdateCustomerDTO } from '../types/customer.types';
import { clientsService } from '../services/customer/clients.service';

export const useCustomer = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCustomers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await clientsService.getAll();
            setCustomers(data);
            return data;
        } catch (err: any) {
            setError(err.message || 'Erro ao buscar clientes');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createCustomer = async (data: CreateCustomerDTO) => {
        setIsLoading(true);
        try {
            const newCustomer = await clientsService.create(data);
            setCustomers(prev => [...prev, newCustomer]);
            return newCustomer;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao criar cliente.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const updateCustomer = async (id: string, data: UpdateCustomerDTO) => {
        setIsLoading(true);
        try {
            const updated = await clientsService.update(id, data);
            setCustomers(prev => prev.map(c => c.id === id ? updated : c));
            return updated;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao atualizar cliente.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const searchCustomers = useCallback(async (query: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await clientsService.search(query);
            setCustomers(data);
            return data;
        } catch (err: any) {
            setError(err.message || 'Erro ao buscar clientes');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        customers,
        isLoading,
        error,
        fetchCustomers,
        createCustomer,
        updateCustomer,
        searchCustomers,
    };
};
