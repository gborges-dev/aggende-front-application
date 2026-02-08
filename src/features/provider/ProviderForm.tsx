import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useProvider } from '../../hooks/useProvider';
import { AlertCircle, CheckCircle, Plus, X } from 'lucide-react';
import { useState } from 'react';

const providerSchema = z.object({
    name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    email: z.string().email('E-mail inválido'),
    phone: z.string().optional(),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
    specialties: z.array(z.string()).min(1, 'Adicione pelo menos uma especialidade'),
});

type ProviderFormValues = z.infer<typeof providerSchema>;
export const ProviderForm = ({ onSuccess }: { onSuccess?: () => void }) => {
    const { createProvider, isLoading } = useProvider();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [newSpecialty, setNewSpecialty] = useState('');

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors },
    } = useForm<ProviderFormValues>({
        resolver: zodResolver(providerSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            password: '',
            specialties: [],
        }
    });

    const specialties = watch('specialties');

    const addSpecialty = () => {
        if (!newSpecialty.trim()) return;
        if (specialties.includes(newSpecialty.trim())) {
            setNewSpecialty('');
            return;
        }
        setValue('specialties', [...specialties, newSpecialty.trim()], { shouldValidate: true });
        setNewSpecialty('');
    };

    const removeSpecialty = (index: number) => {
        const updated = specialties.filter((_, i) => i !== index);
        setValue('specialties', updated, { shouldValidate: true });
    };

    const onSubmit = async (data: ProviderFormValues) => {
        setError(null);
        setSuccess(false);
        try {
            await createProvider({
                user: {
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    password: data.password,
                },
                email: data.email,
                specialties: data.specialties,
                active: true
            });
            setSuccess(true);
            reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao cadastrar prestador.');
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {success && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle size={18} />
                    Prestador cadastrado com sucesso!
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
                <Input label="Senha" placeholder="********" error={errors.password?.message} {...register('password')} />

                <div>
                    <label className="text-sm font-medium text-secondary-700 block mb-1.5">Especialidades</label>
                    <div className="flex gap-2 mb-3">
                        <Input
                            placeholder="Ex: Barbeiro"
                            value={newSpecialty}
                            onChange={(e) => setNewSpecialty(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSpecialty(); } }}
                        />
                        <Button type="button" variant="outline" onClick={addSpecialty}>
                            <Plus size={18} />
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {specialties.map((spec, idx) => (
                            <span key={idx} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-bold ring-1 ring-primary-200">
                                {spec}
                                <button type="button" onClick={() => removeSpecialty(idx)} className="hover:text-primary-900">
                                    <X size={14} />
                                </button>
                            </span>
                        ))}
                    </div>
                    {errors.specialties && <p className="text-xs font-medium text-red-500 mt-1">{errors.specialties.message}</p>}
                </div>

            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
                Cadastrar Prestador
            </Button>
        </form>
    );
};
