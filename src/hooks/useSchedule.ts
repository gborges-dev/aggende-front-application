import { useState, useCallback } from 'react';
import { appointmentsService } from '../services/schedule/appointments.service';
import { type Event, type GetEventsParams, type CreateEventDTO } from '../types/schedule.types';

export const useSchedule = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [events, setEvents] = useState<Event[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchEvents = useCallback(async (params?: GetEventsParams) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await appointmentsService.getAll(params);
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
            const newEvent = await appointmentsService.create(data);
            setEvents(prev => [...prev, newEvent]);
            return newEvent;
        } catch (err: any) {
            setError('Erro ao criar agendamento.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const updateEvent = async (id: string, data: Partial<CreateEventDTO> & { status?: Event['status'] }) => {
        setIsLoading(true);
        setError(null);
        try {
            let updatedEvent: Event | null = null;

            if (data.status) {
                updatedEvent = await appointmentsService.updateStatus(id, data.status);
            } else if (data.date && data.time) {
                updatedEvent = await appointmentsService.reschedule(id, data.date, data.time);
            }

            if (updatedEvent) {
                setEvents(prev => prev.map(e => e.id === id ? updatedEvent! : e));
                return updatedEvent;
            }

            throw new Error("Update not supported for these fields yet");
        } catch (err: any) {
            console.error(err);
            setError('Erro ao atualizar agendamento.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const cancelEvent = async (id: string, reason?: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const canceledEvent = await appointmentsService.cancel(id, reason);
            setEvents(prev => prev.map(e => e.id === id ? canceledEvent : e));
            return canceledEvent;
        } catch (err: any) {
            setError('Erro ao cancelar agendamento.');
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
        updateEvent,
        cancelEvent
    };
};
