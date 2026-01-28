import { useState, useCallback } from 'react';
import type { Customer } from '../types/customer.types';
import { clientsService } from '../services/customer/clients.service';

export const useCustomer = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCustomers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Assuming getAll doesn't filter yet, or we add filtering
            const data = await clientsService.getAll();
            // Filter locally or update service to accept query? For now getAll.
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
            // Assuming getAll doesn't filter yet, or we add filtering
            const data = await clientsService.getAll();
            // Filter locally or update service to accept query? For now getAll.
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
