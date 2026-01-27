export interface Event {
    id: string;
    customer: string;
    service: string;
    providerId: string;
    time: string; // HH:mm
    date: string; // ISO Date
    status: 'confirmado' | 'pendente' | 'cancelado';
}

export interface CreateEventDTO {
    customer: string;
    serviceId: string;
    providerId: string;
    time: string;
    date: string;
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
