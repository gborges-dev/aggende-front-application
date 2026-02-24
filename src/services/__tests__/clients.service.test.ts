import { describe, it, expect, vi, beforeEach } from 'vitest';
import { clientsService } from '../customer/clients.service';
import { httpClient } from '../api/httpClient';

vi.mock('../api/httpClient', () => ({
    httpClient: {
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
    },
}));

const mockCustomer = {
    id: '1',
    user: {
        id: 'u1',
        name: 'Cliente',
        email: 'cliente@example.com',
        phone: '11999999999',
        active: true,
        type: 'CLIENT' as const,
    },
};

describe('clientsService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should get all clients', async () => {
        (httpClient.get as any).mockResolvedValue([mockCustomer]);

        const result = await clientsService.getAll();

        expect(httpClient.get).toHaveBeenCalledWith('/clients');
        expect(result).toEqual([mockCustomer]);
    });

    it('should get client by id', async () => {
        (httpClient.get as any).mockResolvedValue(mockCustomer);

        const result = await clientsService.getById('1');

        expect(httpClient.get).toHaveBeenCalledWith('/clients/1');
        expect(result).toEqual(mockCustomer);
    });

    it('should create client', async () => {
        const createDto = {
            name: 'Novo',
            email: 'novo@example.com',
            password: 'senha123',
            type: 'CLIENT' as const,
        };
        (httpClient.post as any).mockResolvedValue(mockCustomer);

        const result = await clientsService.create(createDto);

        expect(httpClient.post).toHaveBeenCalledWith('/users', createDto);
        expect(result).toEqual(mockCustomer);
    });

    it('should update client', async () => {
        const updateDto = { name: 'Atualizado', email: 'atual@example.com', type: 'CLIENT' as const };
        (httpClient.put as any).mockResolvedValue({ ...mockCustomer, user: { ...mockCustomer.user, ...updateDto } });

        await clientsService.update('1', updateDto);

        expect(httpClient.put).toHaveBeenCalledWith('/users/1', updateDto);
    });

    it('should search clients with query', async () => {
        (httpClient.get as any).mockResolvedValue([mockCustomer]);

        const result = await clientsService.search('joão');

        expect(httpClient.get).toHaveBeenCalledWith('/clients', { params: { search: 'joão' } });
        expect(result).toEqual([mockCustomer]);
    });

    it('should delete client', async () => {
        (httpClient.delete as any).mockResolvedValue(undefined);

        await clientsService.delete('1');

        expect(httpClient.delete).toHaveBeenCalledWith('/users/1');
    });
});
