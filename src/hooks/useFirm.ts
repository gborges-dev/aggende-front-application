import { useState, useCallback } from 'react';
import { tenantsService } from '../services/firm/tenants.service';
import { type Firm, type CreateFirmDTO } from '../types/firm.types';

export const useFirm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [firms, setFirms] = useState<Firm[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchFirms = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await tenantsService.getAll();
            setFirms(data);
            return data;
        } catch (err: any) {
            setError('Erro ao carregar empresas.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createFirm = async (data: CreateFirmDTO) => {
        setIsLoading(true);
        try {
            const newFirm = await tenantsService.create(data);
            setFirms(prev => [...prev, newFirm]);
            return newFirm;
        } catch (err: any) {
            setError('Erro ao criar empresa.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        firms,
        isLoading,
        error,
        fetchFirms,
        createFirm,
    };
};
