import api from '../api/api';
import { type Firm, type CreateFirmDTO, type UpdateFirmDTO } from '../../types/firm.types';

const MOCK_FIRMS: Firm[] = [
    {
        id: '1',
        name: 'Clínica Aggende Matriz',
        cnpj: '12.345.678/0001-99',
        email: 'contato@aggende.com.br',
        phone: '(11) 4002-8922',
        active: true,
        address: {
            street: 'Av. Paulista',
            number: '1000',
            neighborhood: 'Bela Vista',
            city: 'São Paulo',
            state: 'SP',
            zipCode: '01310-100'
        },
        responsible: {
            name: 'Gabriel Silva',
            email: 'gabriel@aggende.com.br',
            phone: '(11) 99999-0000'
        }
    }
];

export const FirmService = {
    create: async (data: CreateFirmDTO): Promise<Firm> => {
        const response = await api.post<Firm>('/firm', data);
        return response.data;
    },

    getAll: async (): Promise<Firm[]> => {
        try {
            const response = await api.get<Firm[]>('/firm');
            return response.data;
        } catch (error) {
            console.warn('API error, falling back to mock firms:', error);
            await new Promise(resolve => setTimeout(resolve, 500));
            return MOCK_FIRMS;
        }
    },

    getById: async (id: string): Promise<Firm> => {
        try {
            const response = await api.get<Firm>(`/firm/${id}`);
            return response.data;
        } catch (error) {
            const firm = MOCK_FIRMS.find(f => f.id === id);
            if (firm) return firm;
            throw error;
        }
    },

    update: async (id: string, data: UpdateFirmDTO): Promise<Firm> => {
        const response = await api.put<Firm>(`/firm/${id}`, data);
        return response.data;
    },
};
