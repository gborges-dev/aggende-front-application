import { useEffect, useRef } from 'react';
import { useToast } from '../components/Toast';
import { useNotifications } from '../context/NotificationContext';
import type { Event } from '../types/schedule.types';

const ALERT_WINDOW_MINUTES = 10; // alertar quando faltar ≤ 10 min

/**
 * Watches today's appointments and, for any that are within
 * ALERT_WINDOW_MINUTES minutes from now:
 *  - adds a persistent entry in the NotificationContext (bell icon)
 *  - fires a transient toast popup
 *
 * Each appointment is processed only once per session.
 */
export const useAppointmentNotifications = (events: Event[]) => {
    const { addToast } = useToast();
    const { addNotification } = useNotifications();
    const notifiedIds = useRef<Set<string>>(new Set());

    const checkUpcoming = () => {
        const now = new Date();
        // Use local date (YYYY-MM-DD) instead of ISO UTC date
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const todayStr = `${year}-${month}-${day}`;

        const nowMinutes = now.getHours() * 60 + now.getMinutes();

        for (const event of events) {
            if (!event?.date || !event?.time) continue;

            // Normalize event date part
            const eventDatePart = event.date.includes('T') ? event.date.split('T')[0] : event.date;

            if (eventDatePart !== todayStr) continue;
            if (event.status === 'cancelado') continue;
            if (notifiedIds.current.has(event.id)) continue;

            const [h, m] = event.time.split(':').map(Number);
            const eventMinutes = h * 60 + m;
            const diff = eventMinutes - nowMinutes; // positive = future

            // Adjust window: also notify if it just started (0) and up to ALERT_WINDOW_MINUTES
            if (diff >= 0 && diff <= ALERT_WINDOW_MINUTES) {
                notifiedIds.current.add(event.id);

                const diffLabel =
                    diff === 0 ? 'agora'
                        : diff === 1 ? 'em 1 minuto'
                            : `em ${diff} minutos`;

                const title = `Agendamento Próximo`;
                const message = `${event.time} - ${event.customer} (${event.service}) ${diffLabel}`;

                // Persistent bell notification
                addNotification({ type: 'warning', title, message });

                // Transient toast popup
                addToast({ type: 'warning', title, message, duration: 10_000 });
            }
        }
    };

    useEffect(() => {
        checkUpcoming();
        // Slightly more frequent check for better accuracy
        const interval = setInterval(checkUpcoming, 15_000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [events]);
};
