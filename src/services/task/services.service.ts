import { httpClient } from '../api/httpClient';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../../types/task.types';

// Mapping "Services" requirement to "Task" types as found in codebase
// Initializing as servicesService but using Task types
export const servicesService = {
    async create(data: CreateTaskDTO): Promise<Task> {
        const response = await httpClient.post<Task>('/services', data);
        return response as unknown as Task;
    },

    async getAll(): Promise<Task[]> {
        const response = await httpClient.get<Task[]>('/services');
        return response as unknown as Task[];
    },

    async getById(id: string): Promise<Task> {
        const response = await httpClient.get<Task>(`/services/${id}`);
        return response as unknown as Task;
    },

    async update(id: string, data: UpdateTaskDTO): Promise<Task> {
        const response = await httpClient.put<Task>(`/services/${id}`, data);
        return response as unknown as Task;
    },

    async delete(id: string): Promise<void> {
        await httpClient.delete(`/services/${id}`);
    },
};
