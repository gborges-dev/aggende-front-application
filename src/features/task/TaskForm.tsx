import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useTask } from '../../hooks/useTask';
import type { Task } from '../../types/task.types';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const taskSchema = z.object({
    name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    description: z.string().min(5, 'A descrição deve ter pelo menos 5 caracteres'),
    durationMinutes: z.number().min(1, 'A duração deve ser de pelo menos 1 minuto'),
    priceCents: z.number().min(1, 'O preço deve ser maior que zero'),
});

type TaskFormValues = z.infer<typeof taskSchema>;

type TaskFormProps = {
    onSuccess?: () => void;
    task?: Task | null;
};

export const TaskForm = ({ onSuccess, task }: TaskFormProps) => {
    const { createTask, updateTask, isLoading } = useTask();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),
    });

    useEffect(() => {
        if (task) {
            reset({
                name: task.name,
                description: task.description,
                durationMinutes: task.durationMinutes,
                priceCents: task.priceCents,
            });
        }
    }, [task, reset]);

    const onSubmit = async (data: TaskFormValues) => {
        setError(null);
        setSuccess(false);
        try {
            if (task) {
                await updateTask(task.id, data);
            } else {
                await createTask(data);
            }
            setSuccess(true);
            reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || (task ? 'Erro ao atualizar serviço.' : 'Erro ao criar serviço.'));
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {success && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle size={18} />
                    {task ? 'Serviço atualizado com sucesso!' : 'Serviço criado com sucesso!'}
                </div>
            )}

            {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-100 flex items-center gap-2 text-red-600 text-sm font-medium">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <Input
                label="Nome do Serviço"
                placeholder="Corte de Cabelo Masculino"
                error={errors.name?.message}
                {...register('name')}
            />

            <Input
                label="Descrição"
                placeholder="Corte moderno com lavagem inclusa"
                error={errors.description?.message}
                {...register('description')}
            />

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Duração (minutos)"
                    type="number"
                    placeholder="30"
                    error={errors.durationMinutes?.message}
                    {...register('durationMinutes', { valueAsNumber: true })}
                />
                <Input
                    label="Preço (R$)"
                    type="number"
                    step="0.01"
                    placeholder="50.00"
                    error={errors.priceCents?.message}
                    {...register('priceCents', { valueAsNumber: true })}
                />
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
                {task ? 'Atualizar Serviço' : 'Salvar Serviço'}
            </Button>
        </form>
    );
};
