import { useState, useEffect, useRef } from 'react';
import {
    Plus,
    MoreVertical,
    Edit3,
    Power,
    X,
    Filter
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Skeleton } from '../../components/Skeleton';
import { Modal, type DialogBaseRef } from '../../components/Modal';
import { ConfirmModal } from '../../components/ConfirmModal';
import { ProviderForm } from './ProviderForm';
import { useProvider } from '../../hooks/useProvider';
import type { Provider } from '../../types/provider.types';

export const ProvidersPage = () => {
    const { providers, isLoading, error, fetchProviders, updateProvider } = useProvider();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState<Provider | undefined>(undefined);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

    const [providerToToggle, setProviderToToggle] = useState<Provider | null>(null);
    const confirmModalRef = useRef<DialogBaseRef>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchProviders();
    }, [fetchProviders]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        };

        if (openMenuId) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openMenuId]);


    const filteredProviders = providers.filter(provider => {
        const matchesSearch = provider.user.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all'
            ? true
            : statusFilter === 'active'
                ? provider.user.active
                : !provider.user.active;
        return matchesSearch && matchesStatus;
    });

    const handleEdit = (provider: Provider) => {
        setSelectedProvider(provider);
        setIsModalOpen(true);
        setOpenMenuId(null);
    };

    const handleToggleStatus = (provider: Provider) => {
        setOpenMenuId(null);
        setProviderToToggle(provider);
        confirmModalRef.current?.open();
    };

    const confirmStatusChange = async () => {
        if (!providerToToggle) return;

        try {
            await updateProvider(providerToToggle.user.id, {
                name: providerToToggle.user.name,
                email: providerToToggle.user.email,
                phone: providerToToggle.user.phone,
                active: !providerToToggle.user.active
            });
            await fetchProviders();
            confirmModalRef.current?.close();
            setProviderToToggle(null);
        } catch (error) {
            console.error('Failed to toggle status:', error);
        }
    };

    const handleCreateNew = () => {
        setSelectedProvider(undefined);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedProvider(undefined), 300);
    };

    const toggleMenu = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Prestadores</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie sua equipe de profissionais.</p>
                </div>

                <Button size="sm" className="gap-2" onClick={handleCreateNew}>
                    <Plus size={18} />
                    Novo Prestador
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Buscar por nome..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white dark:bg-secondary-900 shadow-sm"
                    />
                </div>
                <div className="w-full md:w-48">
                    <div className="relative">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 rounded-xl text-sm font-medium text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none outline-none cursor-pointer"
                        >
                            <option value="all">Todos</option>
                            <option value="active">Ativos</option>
                            <option value="inactive">Inativos</option>
                        </select>
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 pointer-events-none" size={16} />
                    </div>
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
                                <Card key={provider.id} className="group hover:border-primary-400 dark:hover:border-primary-500 transition-all bg-white dark:bg-secondary-900 overflow-visible relative">
                                    <div className="flex justify-between items-start">
                                        <div className="flex gap-4 items-center">
                                            <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold text-xl ring-4 ring-white dark:ring-secondary-900">
                                                {provider.user.name[0].toUpperCase()}
                                            </div>
                                            <div className="flex flex-col">
                                                <h3 className="font-bold text-lg text-secondary-900 dark:text-white leading-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                    {provider.user.name}
                                                </h3>
                                                <span className="text-xs font-medium text-secondary-500 dark:text-secondary-400 mt-1">
                                                    Profissional
                                                </span>
                                            </div>
                                        </div>

                                        <div className="relative">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={(e) => toggleMenu(e, provider.id)}
                                                className="h-8 w-8 p-0 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-400"
                                            >
                                                {openMenuId === provider.id ? <X size={18} /> : <MoreVertical size={18} />}
                                            </Button>

                                            {openMenuId === provider.id && (
                                                <div
                                                    ref={menuRef}
                                                    className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-secondary-800 rounded-xl shadow-xl border border-secondary-100 dark:border-secondary-700 py-1 z-50 animate-in fade-in zoom-in-95 duration-200"
                                                >
                                                    <button
                                                        onClick={() => handleEdit(provider)}
                                                        className="w-full text-left px-4 py-2.5 text-sm font-medium text-secondary-700 dark:text-secondary-200 hover:bg-secondary-50 dark:hover:bg-secondary-700/50 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Edit3 size={16} className="text-secondary-400" />
                                                        Editar
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleStatus(provider)}
                                                        className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-secondary-50 dark:hover:bg-secondary-700/50 flex items-center gap-2 transition-colors ${provider.user.active ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'
                                                            }`}
                                                    >
                                                        <Power size={16} className={provider.user.active ? 'text-red-500' : 'text-emerald-500'} />
                                                        {provider.user.active ? 'Inativar' : 'Ativar'}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-6 space-y-3">
                                        {provider.user.phone && (
                                            <div className="flex items-center gap-3 group/item">
                                                <a
                                                    href={`https://wa.me/${provider.user.phone.replace(/\D/g, '')}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 group-hover/item:bg-emerald-100 dark:group-hover/item:bg-emerald-900/40 transition-colors"
                                                    title="Conversar no WhatsApp"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                                                        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                                                    </svg>
                                                </a>
                                                <span className="text-sm font-medium text-secondary-600 dark:text-secondary-300">
                                                    {provider.user.phone}
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-3 group/item">
                                            <a
                                                href={`mailto:${provider.user.email}`}
                                                className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 group-hover/item:bg-primary-100 dark:group-hover/item:bg-primary-900/40 transition-colors"
                                                title="Enviar E-mail"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                                </svg>
                                            </a>
                                            <span className="text-sm font-medium text-secondary-600 dark:text-secondary-300 truncate" title={provider.user.email}>
                                                {provider.user.email}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-secondary-100 dark:border-secondary-800 flex items-center justify-between">
                                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${provider.user.active
                                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                            : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                            }`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${provider.user.active ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                            {provider.user.active ? 'Ativo' : 'Inativo'}
                                        </div>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-secondary-500 dark:text-secondary-400 font-medium bg-white dark:bg-secondary-900 rounded-2xl border border-dashed border-secondary-300 dark:border-secondary-800">
                                {providers.length === 0 && !searchTerm && statusFilter === 'all'
                                    ? (error ? `Erro: ${error}` : 'Nenhum prestador encontrado.')
                                    : 'Nenhum prestador encontrado com os filtros atuais.'}
                            </div>
                        )}
                    </>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={selectedProvider ? "Editar Prestador" : "Novo Prestador"}
            >
                <ProviderForm
                    provider={selectedProvider}
                    onSuccess={() => {
                        handleCloseModal();
                        fetchProviders();
                    }}
                />
            </Modal>

            <ConfirmModal
                ref={confirmModalRef}
                title={providerToToggle?.user.active ? 'Inativar Prestador' : 'Ativar Prestador'}
                description={providerToToggle?.user.active
                    ? `Tem certeza que deseja inativar o prestador ${providerToToggle.user.name}? Ele não poderá mais acessar o sistema.`
                    : `Tem certeza que deseja ativar o prestador ${providerToToggle?.user.name}? Ele voltará a ter acesso ao sistema.`
                }
                confirmLabel={providerToToggle?.user.active ? 'Inativar' : 'Ativar'}
                tone={providerToToggle?.user.active ? 'danger' : 'neutral'}
                onConfirm={confirmStatusChange}
                onCancel={() => setProviderToToggle(null)}
                isLoading={isLoading}
            />
        </div>
    );
};
