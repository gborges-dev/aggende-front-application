import { useEffect, useRef } from 'react';
import { useToast } from '../components/Toast';
import { useNotifications } from '../context/NotificationContext';
import type { Event } from '../types/schedule.types';

const ALERT_WINDOW_MINUTES = 10; // alertar quando faltar ≤ 10 min
const CHECK_INTERVAL_MS = 30_000; // verificar a cada 30 segundos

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
        const todayStr = now.toISOString().split('T')[0];
        const nowMinutes = now.getHours() * 60 + now.getMinutes();

        for (const event of events) {
            if (event.date !== todayStr) continue;
            if (event.status === 'cancelado') continue;
            if (notifiedIds.current.has(event.id)) continue;

            const [h, m] = event.time.split(':').map(Number);
            const eventMinutes = h * 60 + m;
            const diff = eventMinutes - nowMinutes; // positive = future

            if (diff >= 0 && diff <= ALERT_WINDOW_MINUTES) {
                notifiedIds.current.add(event.id);

                const diffLabel =
                    diff === 0 ? 'agora'
                        : diff === 1 ? 'em 1 minuto'
                            : `em ${diff} minutos`;

                const title = `Agendamento às ${event.time}`;
                const message = `${event.customer} · ${event.service} · ${diffLabel}`;

                // Persistent bell notification
                addNotification({ type: 'warning', title, message });

                // Transient toast popup
                addToast({ type: 'warning', title, message, duration: 10_000 });
            }
        }
    };

    useEffect(() => {
        checkUpcoming();
        const interval = setInterval(checkUpcoming, CHECK_INTERVAL_MS);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [events]);
};
