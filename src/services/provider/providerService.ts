import api from '../api/api';
import { type Provider, type CreateProviderDTO } from '../../types/provider.types';

const MOCK_PROVIDERS: Provider[] = [
    {
        id: '1',
        name: 'Dr. Lucas Ribeiro',
        specialties: ['Cardiologia', 'Clínica Geral'],
        workingHours: { start: '08:00', end: '18:00' }
    },
    {
        id: '2',
        name: 'Dra. Beatriz Santos',
        specialties: ['Dermatologia', 'Estética'],
        workingHours: { start: '09:00', end: '17:00' }
    },
    {
        id: '3',
        name: 'Dr. Marcos Oliveira',
        specialties: ['Ortopedia'],
        workingHours: { start: '07:00', end: '16:00' }
    }
];

export const ProviderService = {
    getAll: async (): Promise<Provider[]> => {
        try {
            const response = await api.get<Provider[]>('/provider');
            return response.data;
        } catch (error) {
            console.warn('API error, falling back to mock providers:', error);
            await new Promise(resolve => setTimeout(resolve, 500));
            return MOCK_PROVIDERS;
        }
    },

    create: async (data: CreateProviderDTO): Promise<Provider> => {
        const response = await api.post<Provider>('/provider', data);
        return response.data;
    },
};
