import { useState, useCallback } from 'react';
import type { Customer } from '../types/customer.types';
import { customerService } from '../services/customer/customerService';

export const useCustomer = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCustomers = useCallback(async (query?: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await customerService.getCustomers(query);
            setCustomers(data);
        } catch (err: any) {
            setError(err.message || 'Erro ao buscar clientes');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const searchCustomers = useCallback(async (query: string) => {
        if (!query || query.length < 2) {
            setCustomers([]);
            return;
        }

        setIsLoading(true);
        try {
            const data = await customerService.getCustomers(query);
            setCustomers(data);
        } catch (err: any) {
            setError(err.message || 'Erro ao pesquisar clientes');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        customers,
        isLoading,
        error,
        fetchCustomers,
        searchCustomers
    };
};
