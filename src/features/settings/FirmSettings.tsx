import { useState, useEffect } from 'react';
import { Building2, Plus, AlertCircle, MapPin, Phone as PhoneIcon, Mail as MailIcon, User, Store } from 'lucide-react';
import { Button } from '../../components/Button';
import { Loader } from '../../components/Loader';
import { Modal } from '../../components/Modal';
import { FirmForm } from '../firm/FirmForm';
import { useFirm } from '../../hooks/useFirm';
import { cn } from '../../utils/cn';

export const FirmSettings = () => {
    const { firms, isLoading, error, fetchFirms } = useFirm();
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchFirms();
    }, [fetchFirms]);

    return (
        <div className="relative h-full">
            {isLoading && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl">
                    <Loader size="lg" />
                </div>
            )}

            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white flex items-center gap-2 transition-colors">
                    <Building2 size={24} className="text-primary-500" />
                    Estabelecimento
                </h3>
                <Button size="sm" variant="outline" className="gap-2" onClick={() => setIsModalOpen(true)}>
                    <Plus size={16} />
                    Cadastrar Novo
                </Button>
            </div>

            {error && (
                <div className="p-4 mb-6 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-400 flex items-center gap-3 transition-colors">
                    <AlertCircle size={20} />
                    <p className="font-medium">{error}</p>
                </div>
            )}

            <div className="space-y-4">
                {firms.length > 0 ? (
                    firms.map(firm => (
                        <div key={firm.id} className="p-6 border border-secondary-200 dark:border-secondary-800 rounded-2xl hover:border-primary-400 dark:hover:border-primary-500 transition-colors bg-secondary-50/30 dark:bg-secondary-900/30">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-lg font-black text-secondary-900 dark:text-white uppercase transition-colors">{firm.name}</h4>
                                    <p className="text-xs text-secondary-500 dark:text-secondary-400 font-bold uppercase tracking-widest transition-colors">CNPJ: {firm.cnpj}</p>
                                </div>
                                <span className={cn(
                                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors",
                                    firm.active
                                        ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                                        : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                                )}>
                                    {firm.active ? 'Ativo' : 'Inativo'}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-sm text-secondary-600 dark:text-secondary-300 font-medium transition-colors">
                                <div className="flex items-start gap-2">
                                    <MapPin size={16} className="text-secondary-400 dark:text-secondary-500 mt-0.5 shrink-0" />
                                    <span>{firm.address.street}, {firm.address.number} - {firm.address.neighborhood}, {firm.address.city}/{firm.address.state}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <PhoneIcon size={16} className="text-secondary-400 dark:text-secondary-500 shrink-0" />
                                    <span>{firm.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MailIcon size={16} className="text-secondary-400 dark:text-secondary-500 shrink-0" />
                                    <span>{firm.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <User size={16} className="text-secondary-400 dark:text-secondary-500 shrink-0" />
                                    <span>Resp: {firm.responsible.name}</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : !isLoading && (
                    <div className="py-12 text-center space-y-4 bg-secondary-50 dark:bg-secondary-900/50 rounded-2xl border-2 border-dashed border-secondary-200 dark:border-secondary-800 transition-colors">
                        <div className="w-16 h-16 bg-white dark:bg-secondary-900 text-secondary-300 dark:text-secondary-700 rounded-full flex items-center justify-center mx-auto shadow-sm transition-colors">
                            <Store size={32} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-secondary-900 dark:text-white transition-colors">Nenhum estabelecimento cadastrado</h3>
                            <p className="text-secondary-500 dark:text-secondary-400 max-w-xs mx-auto text-sm font-medium transition-colors">Configure as informações da sua empresa para começar a gerenciar sua agenda.</p>
                        </div>
                        <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>Começar agora</Button>
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Cadastrar Estabelecimento"
                size="lg"
            >
                <FirmForm onSuccess={() => {
                    setTimeout(() => setIsModalOpen(false), 2000);
                    fetchFirms();
                }} />
            </Modal>
        </div>
    );
};
