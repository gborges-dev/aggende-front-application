import { useState, useEffect } from 'react';
import {
    Plus,
    Clock,
    MoreVertical,
    Trash2,
    Edit2,
    Star
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Skeleton } from '../../components/Skeleton';
import { Modal } from '../../components/Modal';
import { ProviderForm } from './ProviderForm';
import { useProvider } from '../../hooks/useProvider';

export const ProvidersPage = () => {
    const { providers, isLoading, error, fetchProviders } = useProvider();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchProviders();
    }, [fetchProviders]);

    const filteredProviders = providers.filter(provider =>
        provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Prestadores</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie sua equipe de profissionais.</p>
                </div>

                <Button size="sm" className="gap-2" onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} />
                    Novo Prestador
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Buscar por nome ou especialidade..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white dark:bg-secondary-900 shadow-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading && providers.length === 0 ? (
                    Array(6).fill(0).map((_, i) => (
                        <Card key={i} padding="none" className="overflow-hidden">
                            <Skeleton className="h-24 w-full rounded-none" />
                            <div className="px-6 pb-6 pt-0 -mt-10 relative z-10">
                                <Skeleton className="w-20 h-20 rounded-2xl p-1 mb-4" />
                                <div className="mb-4">
                                    <Skeleton className="h-6 w-3/4 mb-2" />
                                    <Skeleton className="h-3 w-1/2" />
                                </div>
                                <div className="flex gap-1.5 mb-6">
                                    <Skeleton className="h-4 w-16" />
                                    <Skeleton className="h-4 w-16" />
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
                                    <Skeleton className="h-4 w-24" />
                                    <div className="flex gap-2">
                                        <Skeleton className="h-8 w-8 rounded-full" />
                                        <Skeleton className="h-8 w-8 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <>
                        {filteredProviders.length > 0 ? (
                            filteredProviders.map(provider => (
                                <Card key={provider.id} padding="none" className="group border-secondary-200 dark:border-secondary-800 hover:border-primary-400 dark:hover:border-primary-500 transition-all overflow-hidden bg-white dark:bg-secondary-900">
                                    <div className="relative h-24 bg-primary-600 overflow-hidden">
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                                        <div className="absolute top-4 right-4">
                                            <Button variant="ghost" size="sm" className="p-1.5 h-auto rounded-full bg-white/20 text-white hover:bg-white/40 border-transparent dark:hover:bg-secondary-900/40">
                                                <MoreVertical size={16} />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="px-6 pb-6 pt-0 -mt-10 relative z-10">
                                        <div className="w-20 h-20 rounded-2xl bg-white dark:bg-secondary-800 p-1 shadow-lg mb-4">
                                            <div className="w-full h-full rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold text-2xl border-2 border-primary-50 dark:border-primary-800/50">
                                                {provider.name[0]}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h3 className="text-lg font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                                                {provider.name}
                                            </h3>
                                            <div className="flex items-center gap-1 text-amber-500 mt-0.5">
                                                <Star size={14} fill="currentColor" />
                                                <span className="text-xs font-bold text-secondary-500 dark:text-secondary-400">Novo Profissional</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 mb-6">
                                            {provider.specialties.map((spec, idx) => (
                                                <span key={idx} className="px-2 py-0.5 rounded-lg bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 text-[10px] font-bold uppercase tracking-wider transition-colors">
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-800 transition-colors">
                                            <div className="flex items-center gap-2 text-secondary-500 dark:text-secondary-400 font-medium">
                                                <Clock size={16} />
                                                <span className="text-xs">{provider.workingHours.start} - {provider.workingHours.end}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="sm" className="p-1.5 h-auto text-secondary-400 hover:text-primary-600">
                                                    <Edit2 size={16} />
                                                </Button>
                                                <Button variant="ghost" size="sm" className="p-1.5 h-auto text-secondary-400 hover:text-red-500">
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-secondary-500 dark:text-secondary-400 font-medium bg-white dark:bg-secondary-900 rounded-2xl border border-dashed border-secondary-300 dark:border-secondary-800">
                                {error ? `Erro: ${error}` : 'Nenhum prestador encontrado.'}
                            </div>
                        )}
                    </>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Novo Prestador"
            >
                <ProviderForm onSuccess={() => {
                    setTimeout(() => setIsModalOpen(false), 1500);
                    fetchProviders();
                }} />
            </Modal>
        </div>
    );
};
