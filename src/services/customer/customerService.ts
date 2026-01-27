import type { Customer } from '../../types/customer.types';

// Mock data for initial development
const mockCustomers: Customer[] = [
    { id: '1', name: 'Mariana Silva', email: 'mariana.silva@email.com', phone: '(11) 98765-4321', lastVisit: '2026-01-20', totalAppointments: 12, avatarLetter: 'M' },
    { id: '2', name: 'Ricardo Oliveira', email: 'ricardo.oli@email.com', phone: '(11) 91234-5678', lastVisit: '2026-01-15', totalAppointments: 5, avatarLetter: 'R' },
    { id: '3', name: 'Ana Clara', email: 'ana.clara@email.com', phone: '(11) 99999-8888', lastVisit: '2026-01-18', totalAppointments: 8, avatarLetter: 'A' },
    { id: '4', name: 'Bebé Ferreira', email: 'bebe.f@email.com', phone: '(11) 97777-6666', lastVisit: '2025-12-10', totalAppointments: 3, avatarLetter: 'B' },
    { id: '5', name: 'Carlos Santos', email: 'carlos.s@email.com', phone: '(11) 96666-5555', lastVisit: '2026-01-22', totalAppointments: 2, avatarLetter: 'C' },
];

export const customerService = {
    async getCustomers(query?: string): Promise<Customer[]> {
        // In a real app: return (await api.get('/customers', { params: { query } })).data;

        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

        if (!query) return mockCustomers;

        const loweredQuery = query.toLowerCase();
        return mockCustomers.filter(c =>
            c.name.toLowerCase().includes(loweredQuery) ||
            c.email.toLowerCase().includes(loweredQuery) ||
            c.phone.includes(query)
        );
    },

    async getCustomerById(id: string): Promise<Customer | undefined> {
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockCustomers.find(c => c.id === id);
    }
};
