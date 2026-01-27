import { type Event } from '../../types/schedule.types';

const today = new Date().toISOString().split('T')[0];

export const MOCK_EVENTS: Event[] = [
    {
        id: '1',
        customer: 'João Silva',
        service: 'Corte de Cabelo Masculino',
        providerId: 'p1',
        time: '09:00',
        date: today,
        status: 'confirmado'
    },
    {
        id: '2',
        customer: 'Maria Oliveira',
        service: 'Manicure',
        providerId: 'p1',
        time: '10:30',
        date: today,
        status: 'pendente'
    },
    {
        id: '3',
        customer: 'Carlos Souza',
        service: 'Barba e BIGODE',
        providerId: 'p1',
        time: '13:00',
        date: today,
        status: 'confirmado'
    },
    {
        id: '4',
        customer: 'Ana Costa',
        service: 'Coloração',
        providerId: 'p1',
        time: '15:00',
        date: today,
        status: 'confirmado'
    },
    {
        id: '5',
        customer: 'Pedro Santos',
        service: 'Corte de Cabelo Masculino',
        providerId: 'p1',
        time: '16:30',
        date: today,
        status: 'pendente'
    }
];
