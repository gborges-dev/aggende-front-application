import { useState, useCallback } from 'react';
import { professionalsService } from '../services/provider/professionals.service';
import { type Provider, type CreateProviderDTO, type UpdateProviderDTO } from '../types/provider.types';

export const useProvider = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [providers, setProviders] = useState<Provider[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchProviders = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await professionalsService.getAll();
            setProviders(data);
            return data;
        } catch (err: any) {
            setError('Erro ao carregar prestadores.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createProvider = async (data: CreateProviderDTO) => {
        setIsLoading(true);
        try {
            const newProvider = await professionalsService.create(data);
            setProviders(prev => [...prev, newProvider]);
            return newProvider;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao criar prestador.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const updateProvider = async (id: string, data: UpdateProviderDTO) => {
        setIsLoading(true);
        try {
            const updatedProvider = await professionalsService.update(id, data);
            setProviders(prev => prev.map(p => p.id === id ? updatedProvider : p));
            return updatedProvider;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao atualizar prestador.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        providers,
        isLoading,
        error,
        fetchProviders,
        createProvider,
        updateProvider,
    };
};
