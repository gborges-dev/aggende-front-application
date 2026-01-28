import { httpClient } from '../api/httpClient';
import type { WeeklySlot, AvailabilityException, AvailableSlotResponse } from '../../types/schedule.types';

export const availabilityService = {
    async updateWeeklySlots(professionalId: string, slots: WeeklySlot[]): Promise<void> {
        await httpClient.put(`/availability/professional/${professionalId}`, { slots });
    },

    async getWeeklySlots(professionalId: string): Promise<WeeklySlot[]> {
        const { data } = await httpClient.get<WeeklySlot[]>(`/availability/professional/${professionalId}`);
        return data;
    },

    async addException(professionalId: string, exception: AvailabilityException): Promise<void> {
        await httpClient.post(`/availability/professional/${professionalId}/exception`, exception);
    },

    async removeException(professionalId: string, date: string): Promise<void> {
        // Assuming deletion by date or ID. Prompt implied generic delete exception
        await httpClient.delete(`/availability/professional/${professionalId}/exception`, {
            data: { date }
        });
    },

    async getAvailableSlots(professionalId: string, date: string, serviceId?: string): Promise<AvailableSlotResponse[]> {
        const { data } = await httpClient.get<AvailableSlotResponse[]>('/availability/slots', {
            params: { professionalId, date, serviceId }
        });
        return data;
    },
};
