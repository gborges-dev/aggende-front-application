import { useState, useCallback } from 'react';
import { servicesService } from '../services/task/services.service';
import { type Task, type CreateTaskDTO, type UpdateTaskDTO } from '../types/task.types';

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

    const updateTask = async (id: string, data: UpdateTaskDTO) => {
        setIsLoading(true);
        try {
            const updatedTask = await servicesService.update(id, data);
            setTasks(prev => prev.map(task => (task.id === id ? updatedTask : task)));
            return updatedTask;
        } catch (err: any) {
            setError('Erro ao atualizar serviço.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const deleteTask = async (id: string) => {
        setIsLoading(true);
        try {
            await servicesService.delete(id);
            setTasks(prev => prev.filter(task => task.id !== id));
        } catch (err: any) {
            setError('Erro ao deletar serviço.');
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
        updateTask,
        deleteTask,
    };
};
