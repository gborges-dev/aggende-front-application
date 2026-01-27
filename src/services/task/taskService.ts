import api from '../api/api';
import { type Task, type CreateTaskDTO, type UpdateTaskDTO } from '../../types/task.types';

const MOCK_TASKS: Task[] = [
    {
        id: '1',
        name: 'Corte de Cabelo Masculino',
        description: 'Corte tradicional ou degradê, inclui lavagem e finalização com pomada.',
        duration: 45,
        price: 50.00
    },
    {
        id: '2',
        name: 'Barba Completa',
        description: 'Modelagem da barba com toalha quente, navalha e pós-barba premium.',
        duration: 30,
        price: 35.00
    },
    {
        id: '3',
        name: 'Combo: Cabelo + Barba',
        description: 'Experiência completa com corte e barba. O melhor custo-benefício.',
        duration: 75,
        price: 75.00
    },
    {
        id: '4',
        name: 'Limpeza de Pele',
        description: 'Remoção de impurezas, máscara hidratante e massagem facial.',
        duration: 60,
        price: 120.00
    },
    {
        id: '5',
        name: 'Sobrancelha',
        description: 'Design de sobrancelha na pinça ou linha para um olhar renovado.',
        duration: 15,
        price: 25.00
    }
];

export const TaskService = {
    getAll: async (): Promise<Task[]> => {
        try {
            const response = await api.get<Task[]>('/task');
            return response.data;
        } catch (error) {
            console.warn('API error, falling back to mock services:', error);
            await new Promise(resolve => setTimeout(resolve, 500));
            return MOCK_TASKS;
        }
    },

    getById: async (id: string): Promise<Task> => {
        try {
            const response = await api.get<Task>(`/task/${id}`);
            return response.data;
        } catch (error) {
            const task = MOCK_TASKS.find(t => t.id === id);
            if (task) return task;
            throw error;
        }
    },

    create: async (data: CreateTaskDTO): Promise<Task> => {
        const response = await api.post<Task>('/task', data);
        return response.data;
    },

    update: async (id: string, data: UpdateTaskDTO): Promise<Task> => {
        const response = await api.put<Task>(`/task/${id}`, data);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/task/${id}`);
    },
};
