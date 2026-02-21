import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useCustomer } from '../../hooks/useCustomer';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { type Customer } from '../../types/customer.types';

const customerSchema = z.object({
    name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    email: z.string().email('E-mail inválido'),
    phone: z.string().optional(),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

const updateCustomerSchema = customerSchema.extend({
    password: z.string().optional(),
});

type CustomerFormValues = z.infer<typeof updateCustomerSchema>;

export const CustomerForm = ({ onSuccess, customer }: { onSuccess?: () => void; customer?: Customer }) => {
    const { createCustomer, updateCustomer, isLoading } = useCustomer();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CustomerFormValues>({
        resolver: zodResolver(customer ? updateCustomerSchema : customerSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            password: '',
        }
    });

    useEffect(() => {
        if (customer) {
            reset({
                name: customer.user.name,
                email: customer.user.email,
                phone: customer.user.phone || '',
                password: '',
            });
        } else {
            reset({
                name: '',
                email: '',
                phone: '',
                password: '',
            });
        }
    }, [customer, reset]);

    const onSubmit = async (data: CustomerFormValues) => {
        setError(null);
        setSuccess(false);
        try {
            if (customer) {
                await updateCustomer(customer.id, {
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    active: customer.user.active,
                    password: data.password || undefined,
                    type: 'CLIENT'
                });
            } else {
                await createCustomer({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    password: data.password!,
                    type: 'CLIENT',
                });
            }
            setSuccess(true);
            if (!customer) reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || `Erro ao ${customer ? 'atualizar' : 'cadastrar'} cliente.`);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {success && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle size={18} />
                    Cliente {customer ? 'atualizado' : 'cadastrado'} com sucesso!
                </div>
            )}

            {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-100 flex items-center gap-2 text-red-600 text-sm font-medium">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <Input label="Nome do Cliente" placeholder="Ex: Maria Silva" error={errors.name?.message} {...register('name')} />
                <Input label="E-mail" type="email" placeholder="exemplo@email.com" error={errors.email?.message} {...register('email')} />
                <Input label="Telefone (opcional)" placeholder="(11) 99999-9999" error={errors.phone?.message} {...register('phone')} />

                {!customer && (
                    <Input label="Senha" type="password" placeholder="********" error={errors.password?.message} {...register('password')} />
                )}
                {customer && (
                    <Input label="Nova Senha (deixe em branco para não alterar)" type="password" placeholder="********" error={errors.password?.message} {...register('password')} />
                )}
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
                {customer ? 'Salvar Alterações' : 'Cadastrar Cliente'}
            </Button>
        </form>
    );
};
