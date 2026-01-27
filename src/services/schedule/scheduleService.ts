import api from '../api/api';
import {
    type Event,
    type GetEventsParams,
    type CreateEventDTO,
    type UpdateEventDTO,
    type Availability
} from '../../types/schedule.types';

import { MOCK_EVENTS } from './mockEvents';

export const ScheduleService = {
    getEvents: async (params?: GetEventsParams): Promise<Event[]> => {
        try {
            const response = await api.get<Event[]>('/schedule/events', { params });
            return [...MOCK_EVENTS, ...response.data];
        } catch (error) {
            console.error('Failed to fetch events, using mock data:', error);
            return MOCK_EVENTS;
        }
    },

    getEventById: async (id: string): Promise<Event> => {
        const response = await api.get<Event>(`/schedule/events/${id}`);
        return response.data;
    },

    createEvent: async (data: CreateEventDTO): Promise<Event> => {
        const response = await api.post<Event>('/schedule/events', data);
        return response.data;
    },

    updateEvent: async (id: string, data: UpdateEventDTO): Promise<Event> => {
        const response = await api.put<Event>(`/schedule/events/${id}`, data);
        return response.data;
    },

    getAvailability: async (providerId: string, date: string): Promise<Availability[]> => {
        const response = await api.get<Availability[]>('/schedule/availability', {
            params: { providerId, date },
        });
        return response.data;
    },

    getPolicies: async (): Promise<any> => {
        const response = await api.get('/schedule/policies');
        return response.data;
    },
};
