import { useState, useEffect, useRef } from 'react';
import {
    Plus,
    Mail,
    MoreVertical,
    Filter,
    Edit3,
    Power,
    X
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Skeleton } from '../../components/Skeleton';
import { Modal, type DialogBaseRef } from '../../components/Modal';
import { ConfirmModal } from '../../components/ConfirmModal';
import { CustomerForm } from './CustomerForm';
import { useCustomer } from '../../hooks/useCustomer';
import { type Customer } from '../../types/customer.types';

export const CustomersPage = () => {
    const { customers, isLoading, error, fetchCustomers, updateCustomer } = useCustomer();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>(undefined);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

    const [customerToToggle, setCustomerToToggle] = useState<Customer | null>(null);
    const confirmModalRef = useRef<DialogBaseRef>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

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

    const filteredCustomers = customers.filter(customer => {
        const matchesSearch = customer.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customer.user.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all'
            ? true
            : statusFilter === 'active'
                ? customer.user.active
                : !customer.user.active;

        return matchesSearch && matchesStatus;
    });

    const handleEdit = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsModalOpen(true);
        setOpenMenuId(null);
    };

    const handleToggleStatus = (customer: Customer) => {
        setOpenMenuId(null);
        setCustomerToToggle(customer);
        confirmModalRef.current?.open();
    };

    const confirmStatusChange = async () => {
        if (!customerToToggle) return;

        try {
            await updateCustomer(customerToToggle.id, {
                name: customerToToggle.user.name,
                email: customerToToggle.user.email,
                phone: customerToToggle.user.phone,
                active: !customerToToggle.user.active,
                type: 'CLIENT'
            });
            await fetchCustomers();
            confirmModalRef.current?.close();
            setCustomerToToggle(null);
        } catch (error) {
            console.error('Failed to toggle status:', error);
        }
    };

    const handleCreateNew = () => {
        setSelectedCustomer(undefined);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedCustomer(undefined), 300);
    };

    const toggleMenu = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Clientes</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie sua base de clientes e histórico.</p>
                </div>

                <Button size="sm" className="gap-2" onClick={handleCreateNew}>
                    <Plus size={18} />
                    Novo Cliente
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Buscar por nome ou e-mail..."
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
                            <option value="all">Todos os Status</option>
                            <option value="active">Ativos</option>
                            <option value="inactive">Inativos</option>
                        </select>
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 pointer-events-none" size={16} />
                    </div>
                </div>
            </div>

            <Card padding="none" className="!overflow-visible">
                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary-100 dark:border-secondary-800 bg-secondary-50/50 dark:bg-secondary-900/50">
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest">Cliente</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest hidden md:table-cell">Contato</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest text-center">Status</th>
                                <th className="px-6 py-4 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary-100 dark:divide-secondary-800">
                            {isLoading && customers.length === 0 ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="w-10 h-10 rounded-full" />
                                                <Skeleton className="h-4 w-32" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden md:table-cell">
                                            <div className="space-y-1">
                                                <Skeleton className="h-3 w-40" />
                                                <Skeleton className="h-3 w-32" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <Skeleton className="h-6 w-16 mx-auto rounded-full" />
                                        </td>
                                        <td className="px-6 py-4">
                                            <Skeleton className="h-8 w-8 rounded-full" />
                                        </td>
                                    </tr>
                                ))
                            ) : filteredCustomers.length > 0 ? (
                                filteredCustomers.map(customer => (
                                    <tr key={customer.id} className="hover:bg-secondary-50/50 dark:hover:bg-secondary-800/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-200 dark:border-primary-800 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold overflow-hidden shadow-sm transition-colors">
                                                    {customer.user.name[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{customer.user.name}</p>
                                                    <p className="text-xs text-secondary-500 dark:text-secondary-400 font-medium md:hidden">{customer.user.phone || 'Sem telefone'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden md:table-cell">
                                            <div className="flex flex-col gap-2">
                                                <div className="flex items-center gap-2 group/item">
                                                    <a
                                                        href={`mailto:${customer.user.email}`}
                                                        className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors"
                                                        title="Enviar E-mail"
                                                    >
                                                        <Mail size={14} />
                                                    </a>
                                                    <span className="text-xs font-medium text-secondary-600 dark:text-secondary-300 truncate max-w-[200px]" title={customer.user.email}>
                                                        {customer.user.email}
                                                    </span>
                                                </div>

                                                {customer.user.phone && (
                                                    <div className="flex items-center gap-2 group/item">
                                                        <a
                                                            href={`https://wa.me/${customer.user.phone.replace(/\D/g, '')}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                                                            title="Conversar no WhatsApp"
                                                        >
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                width="14"
                                                                height="14"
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
                                                        <span className="text-xs font-medium text-secondary-600 dark:text-secondary-300">
                                                            {customer.user.phone}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${customer.user.active
                                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                                                {customer.user.active ? 'Ativo' : 'Inativo'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right relative">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={(e) => toggleMenu(e, customer.id)}
                                                className="h-8 w-8 p-0 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-400"
                                            >
                                                {openMenuId === customer.id ? <X size={18} /> : <MoreVertical size={18} />}
                                            </Button>

                                            {openMenuId === customer.id && (
                                                <div
                                                    ref={menuRef}
                                                    className="absolute right-6 top-8 w-48 bg-white dark:bg-secondary-800 rounded-xl shadow-xl border border-secondary-100 dark:border-secondary-700 py-1 z-50"
                                                >
                                                    <button
                                                        onClick={() => handleEdit(customer)}
                                                        className="w-full text-left px-4 py-2.5 text-sm font-medium text-secondary-700 dark:text-secondary-200 hover:bg-secondary-50 dark:hover:bg-secondary-700/50 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Edit3 size={16} className="text-secondary-400" />
                                                        Editar
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleStatus(customer)}
                                                        className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-secondary-50 dark:hover:bg-secondary-700/50 flex items-center gap-2 transition-colors ${customer.user.active ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'
                                                            }`}
                                                    >
                                                        <Power size={16} className={customer.user.active ? 'text-red-500' : 'text-emerald-500'} />
                                                        {customer.user.active ? 'Inativar' : 'Ativar'}
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-secondary-500 font-medium">
                                        {error ? `Erro ao carregar clientes: ${error}` : 'Nenhum cliente encontrado.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={selectedCustomer ? "Editar Cliente" : "Novo Cliente"}
            >
                <CustomerForm
                    customer={selectedCustomer}
                    onSuccess={() => {
                        handleCloseModal();
                        fetchCustomers();
                    }}
                />
            </Modal>

            <ConfirmModal
                ref={confirmModalRef}
                title={customerToToggle?.user.active ? 'Inativar Cliente' : 'Ativar Cliente'}
                description={customerToToggle?.user.active
                    ? `Tem certeza que deseja inativar o cliente ${customerToToggle.user.name}?`
                    : `Tem certeza que deseja ativar o cliente ${customerToToggle?.user.name}?`
                }
                confirmLabel={customerToToggle?.user.active ? 'Inativar' : 'Ativar'}
                tone={customerToToggle?.user.active ? 'danger' : 'neutral'}
                onConfirm={confirmStatusChange}
                onCancel={() => setCustomerToToggle(null)}
                isLoading={isLoading}
            />
        </div>
    );
};
