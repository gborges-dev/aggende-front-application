import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useFirm } from '../../hooks/useFirm';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const firmSchema = z.object({
    name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    cnpj: z.string().min(14, 'CNPJ inválido'),
    phone: z.string().min(10, 'Telefone inválido'),
    email: z.string().email('E-mail inválido'),
    address: z.object({
        street: z.string().min(3, 'Rua inválida'),
        number: z.string().min(1, 'Número obrigatório'),
        neighborhood: z.string().min(2, 'Bairro inválido'),
        city: z.string().min(2, 'Cidade inválida'),
        state: z.string().length(2, 'Estado (UF) inválido'),
        zipCode: z.string().min(8, 'CEP inválido'),
    }),
    responsible: z.object({
        name: z.string().min(3, 'Nome do responsável inválido'),
        email: z.string().email('E-mail do responsável inválido'),
        phone: z.string().min(10, 'Telefone do responsável inválido'),
    }),
});

type FirmFormValues = z.infer<typeof firmSchema>;

export const FirmForm = ({ onSuccess }: { onSuccess?: () => void }) => {
    const { createFirm, isLoading } = useFirm();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FirmFormValues>({
        resolver: zodResolver(firmSchema),
    });

    const onSubmit = async (data: FirmFormValues) => {
        setError(null);
        setSuccess(false);
        try {
            await createFirm(data);
            setSuccess(true);
            reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao cadastrar empresa.');
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-h-[70vh] overflow-y-auto px-1">
            {success && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle size={18} />
                    Empresa cadastrada com sucesso!
                </div>
            )}

            {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-100 flex items-center gap-2 text-red-600 text-sm font-medium">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <h3 className="font-bold text-secondary-900 border-b pb-2">Dados Gerais</h3>
                <Input label="Nome da Empresa" placeholder="Aggende Salão" error={errors.name?.message} {...register('name')} />
                <div className="grid grid-cols-2 gap-4">
                    <Input label="CNPJ" placeholder="00.000.000/0000-00" error={errors.cnpj?.message} {...register('cnpj')} />
                    <Input label="Telefone" placeholder="(11) 0000-0000" error={errors.phone?.message} {...register('phone')} />
                </div>
                <Input label="E-mail" type="email" placeholder="contato@empresa.com" error={errors.email?.message} {...register('email')} />
            </div>

            <div className="space-y-4">
                <h3 className="font-bold text-secondary-900 border-b pb-2">Endereço</h3>
                <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                        <Input label="Rua" error={errors.address?.street?.message} {...register('address.street')} />
                    </div>
                    <Input label="Número" error={errors.address?.number?.message} {...register('address.number')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Bairro" error={errors.address?.neighborhood?.message} {...register('address.neighborhood')} />
                    <Input label="CEP" error={errors.address?.zipCode?.message} {...register('address.zipCode')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Cidade" error={errors.address?.city?.message} {...register('address.city')} />
                    <Input label="UF" error={errors.address?.state?.message} {...register('address.state')} />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="font-bold text-secondary-900 border-b pb-2">Responsável</h3>
                <Input label="Nome Completo" error={errors.responsible?.name?.message} {...register('responsible.name')} />
                <div className="grid grid-cols-2 gap-4">
                    <Input label="E-mail" type="email" error={errors.responsible?.email?.message} {...register('responsible.email')} />
                    <Input label="Celular" error={errors.responsible?.phone?.message} {...register('responsible.phone')} />
                </div>
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
                Finalizar Cadastro
            </Button>
        </form>
    );
};
