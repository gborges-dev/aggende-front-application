export type AppointmentStatus = 'SCHEDULED' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';

export const appointmentStatusTranslations: Record<AppointmentStatus, string> = {
    SCHEDULED: 'Agendado',
    CONFIRMED: 'Confirmado',
    CANCELLED: 'Cancelado',
    COMPLETED: 'Concluído',
    NO_SHOW: 'Não Compareceu',
};

export interface Event {
    id: string;
    customer: string;
    service: string;
    providerId: string;
    time: string; // HH:mm
    date: string; // ISO Date
    status: AppointmentStatus;
}

export interface CreateEventDTO {
    clientId: string;
    serviceId: string;
    professionalId: string;
    scheduledAt: string; // ISO Datetime string
}

export interface UpdateEventDTO extends Partial<CreateEventDTO> {
    status?: Event['status'];
}

export interface Availability {
    time: string;
    available: boolean;
}

export interface GetEventsParams {
    includeCancelled?: boolean;
    providerId?: string;
    startDate?: string;
    endDate?: string;
    customerId?: string;
}

export interface WeeklySlot {
    dayOfWeek: number; // 0-6
    startTime: string; // HH:mm
    endTime: string;   // HH:mm
}

export interface AvailabilityException {
    date: string; // YYYY-MM-DD
    available: boolean;
    startTime?: string;
    endTime?: string;
}

export interface AvailableSlotResponse {
    date: string;
    slots: string[]; // HH:mm[]
}
