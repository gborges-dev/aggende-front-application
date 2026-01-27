import { useState, useCallback } from 'react';
import { ScheduleService } from '../services/schedule/scheduleService';
import { type Event, type GetEventsParams, type CreateEventDTO } from '../types/schedule.types';

export const useSchedule = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [events, setEvents] = useState<Event[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchEvents = useCallback(async (params?: GetEventsParams) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await ScheduleService.getEvents(params);
            setEvents(data);
            return data;
        } catch (err: any) {
            setError('Erro ao carregar agendamentos.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createEvent = async (data: CreateEventDTO) => {
        setIsLoading(true);
        setError(null);
        try {
            const newEvent = await ScheduleService.createEvent(data);
            setEvents(prev => [...prev, newEvent]);
            return newEvent;
        } catch (err: any) {
            setError('Erro ao criar agendamento.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        events,
        isLoading,
        error,
        fetchEvents,
        createEvent,
    };
};
