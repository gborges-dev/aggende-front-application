import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { useProvider } from '../../hooks/useProvider';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { UserType, type Provider } from '../../types/provider.types';

const providerSchema = z.object({
    name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    email: z.string().email('E-mail inválido'),
    phone: z.string().optional(),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
    type: z.nativeEnum(UserType, { message: 'Selecione um tipo de usuário' }),
});

const updateProviderSchema = providerSchema.extend({
    password: z.string().optional(),
    type: z.nativeEnum(UserType).optional(),
});

const userTypeOptions = [
    { label: 'Profissional', value: UserType.PROFESSIONAL },
    { label: 'Secretária', value: UserType.SECRETARY },
    { label: 'Cliente', value: UserType.CLIENT },
];

type ProviderFormValues = z.infer<typeof updateProviderSchema>;

export const ProviderForm = ({ onSuccess, provider }: { onSuccess?: () => void; provider?: Provider }) => {
    const { createProvider, updateProvider, isLoading } = useProvider();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProviderFormValues>({
        resolver: zodResolver(provider ? updateProviderSchema : providerSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            password: '',
            type: UserType.PROFESSIONAL,
        }
    });

    useEffect(() => {
        if (provider) {
            reset({
                name: provider.user.name,
                email: provider.user.email,
                phone: provider.user.phone || '',
                password: '',
                type: provider.user.type,
            });
        } else {
            reset({
                name: '',
                email: '',
                phone: '',
                password: '',
                type: UserType.PROFESSIONAL,
            });
        }
    }, [provider, reset]);

    const onSubmit = async (data: ProviderFormValues) => {
        setError(null);
        setSuccess(false);
        try {
            if (provider) {
                await updateProvider(provider.user.id, {
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    type: data.type,
                    active: provider.user.active,
                    password: data.password,
                });
            } else {
                await createProvider({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    password: data.password,
                    type: data.type,
                });
            }
            setSuccess(true);
            if (!provider) reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || `Erro ao ${provider ? 'atualizar' : 'cadastrar'} prestador.`);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {success && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle size={18} />
                    Prestador {provider ? 'atualizado' : 'cadastrado'} com sucesso!
                </div>
            )}

            {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-100 flex items-center gap-2 text-red-600 text-sm font-medium">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <Input label="Nome do Profissional" placeholder="Ex: Rodrigo Siqueira" error={errors.name?.message} {...register('name')} />
                <Input label="E-mail" type="email" placeholder="exemplo@email.com" error={errors.email?.message} {...register('email')} />
                <Input label="Telefone (opcional)" placeholder="(11) 99999-9999" error={errors.phone?.message} {...register('phone')} />

                <Select
                    label="Tipo de Usuário"
                    options={userTypeOptions}
                    error={errors.type?.message}
                    {...register('type')}
                />

                {!provider && (
                    <Input label="Senha" type="password" placeholder="********" error={errors.password?.message} {...register('password')} />
                )}
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
                {provider ? 'Salvar Alterações' : 'Cadastrar Prestador'}
            </Button>
        </form>
    );
};
