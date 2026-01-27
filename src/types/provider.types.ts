export interface WorkingHours {
    start: string; // HH:mm
    end: string;   // HH:mm
}

export interface Provider {
    id: string;
    name: string;
    specialties: string[];
    workingHours: WorkingHours;
}

export type CreateProviderDTO = Omit<Provider, 'id'>;
