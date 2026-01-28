import { httpClient } from '../api/httpClient';
import type { Task } from '../../types/task.types'; // Service type

// Type for the relationship if not defined elsewhere
export interface ProfessionalService {
    professionalId: string;
    serviceId: string;
    service?: Task;
    // Add other fields (price override, duration override) if needed
}

export const professionalServicesService = {
    async associate(professionalId: string, serviceId: string): Promise<void> {
        await httpClient.post('/professional-services', { professionalId, serviceId });
    },

    async getByProfessional(professionalId: string): Promise<ProfessionalService[]> {
        const response = await httpClient.get<ProfessionalService[]>(`/professional-services/professional/${professionalId}`);
        return response as unknown as ProfessionalService[];
    },

    async getByService(serviceId: string): Promise<ProfessionalService[]> {
        const response = await httpClient.get<ProfessionalService[]>(`/professional-services/service/${serviceId}`);
        return response as unknown as ProfessionalService[];
    },

    async dissociate(professionalId: string, serviceId: string): Promise<void> {
        await httpClient.delete(`/professional-services/professional/${professionalId}/service/${serviceId}`);
    },
};
