import { httpClient } from '../api/httpClient';
import type { CreateEventDTO, Event, GetEventsParams } from '../../types/schedule.types';

// Extend types for specific Appointment endpoints if needed
export type AppointmentStatus = 'confirmado' | 'pendente' | 'cancelado' | 'realizado';

export const appointmentsService = {
    async create(data: CreateEventDTO): Promise<Event> {
        const response = await httpClient.post<Event>('/appointments', data);
        return response as unknown as Event;
    },

    async getById(id: string): Promise<Event> {
        const response = await httpClient.get<Event>(`/appointments/${id}`);
        return response as unknown as Event;
    },

    async getAll(params?: GetEventsParams): Promise<Event[]> {
        const response = await httpClient.get<Event[]>('/appointments', { params });
        return response as unknown as Event[];
    },

    async getByClient(clientId: string): Promise<Event[]> {
        const response = await httpClient.get<Event[]>(`/appointments/client/${clientId}`);
        return response as unknown as Event[];
    },

    async getByProfessional(professionalId: string): Promise<Event[]> {
        const response = await httpClient.get<Event[]>(`/appointments/professional/${professionalId}`);
        return response as unknown as Event[];
    },

    async reschedule(id: string, date: string, time: string): Promise<Event> {
        const response = await httpClient.patch<Event>(`/appointments/${id}/reschedule`, { date, time });
        return response as unknown as Event;
    },

    async cancel(id: string, reason?: string): Promise<Event> {
        const response = await httpClient.patch<Event>(`/appointments/${id}/cancel`, { reason });
        return response as unknown as Event;
    },

    async updateStatus(id: string, status: AppointmentStatus): Promise<Event> {
        const response = await httpClient.patch<Event>(`/appointments/${id}/status`, { status });
        return response as unknown as Event;
    },
};
