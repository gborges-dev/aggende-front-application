import { useState, useCallback } from 'react';
import { appointmentsService } from '../services/schedule/appointments.service';
import { type Event, type GetEventsParams, type CreateEventDTO } from '../types/schedule.types';

export const useSchedule = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [events, setEvents] = useState<Event[]>([]);
    const [error, setError] = useState<string | null>(null);

    const mapAppointment = (item: any): Event => {
        const scheduledAt = item.scheduledAt || item.date;
        let datePart = item.date || '';
        let timePart = item.time || '';

        if (scheduledAt && scheduledAt.includes('T')) {
            datePart = scheduledAt.split('T')[0];
            const timeMatch = scheduledAt.split('T')[1].match(/\d{2}:\d{2}/);
            timePart = timeMatch ? timeMatch[0] : '';
        }

        return {
            ...item,
            customer: item.customer || item.client?.name || 'Cliente',
            service: item.service?.name || item.service?.title || item.service || 'Serviço',
            providerId: item.providerId || item.professionalId || '',
            date: datePart,
            time: timePart,
        };
    };

    const fetchEvents = useCallback(async (params?: GetEventsParams) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await appointmentsService.getAll(params);
            const mappedData = Array.isArray(data) ? data.map(mapAppointment) : [];
            setEvents(mappedData);
            return mappedData;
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
            const rawEvent = await appointmentsService.create(data);
            const newEvent = mapAppointment(rawEvent);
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
            } else if (data.scheduledAt) {
                updatedEvent = await appointmentsService.reschedule(id, data.scheduledAt);
            }

            if (updatedEvent) {
                const mappedEvent = mapAppointment(updatedEvent);
                setEvents(prev => prev.map(e => e.id === id ? mappedEvent : e));
                return mappedEvent;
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
            const rawEvent = await appointmentsService.cancel(id, reason);
            const canceledEvent = mapAppointment(rawEvent);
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
