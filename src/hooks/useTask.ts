import { useState, useCallback } from 'react';
import { servicesService } from '../services/task/services.service';
import { type Task, type CreateTaskDTO } from '../types/task.types';

export const useTask = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await servicesService.getAll();
            setTasks(data);
            return data;
        } catch (err: any) {
            setError('Erro ao carregar serviços.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createTask = async (data: CreateTaskDTO) => {
        setIsLoading(true);
        try {
            const newTask = await servicesService.create(data);
            setTasks(prev => [...prev, newTask]);
            return newTask;
        } catch (err: any) {
            setError('Erro ao criar serviço.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        tasks,
        isLoading,
        error,
        fetchTasks,
        createTask,
    };
};
