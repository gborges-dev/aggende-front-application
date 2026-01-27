import { useState, useCallback } from 'react';
import { ProviderService } from '../services/provider/providerService';
import { type Provider, type CreateProviderDTO } from '../types/provider.types';

export const useProvider = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [providers, setProviders] = useState<Provider[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchProviders = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await ProviderService.getAll();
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
            const newProvider = await ProviderService.create(data);
            setProviders(prev => [...prev, newProvider]);
            return newProvider;
        } catch (err: any) {
            setError('Erro ao criar prestador.');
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
    };
};
