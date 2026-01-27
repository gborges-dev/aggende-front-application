import { useState } from 'react';
import {
    User,
    Store,
    Bell,
    Lock,
    CreditCard,
    QrCode,
    ShieldCheck
} from 'lucide-react';
import { Card } from '../../components/Card';
import { cn } from '../../utils/cn';
import { ProfileSettings } from './ProfileSettings';
import { FirmSettings } from './FirmSettings';
import { DeviceConnectionSettings } from './DeviceConnectionSettings';
import { AdminPanelPage } from '../admin/AdminPanelPage';
import { NotificationSettings, SecuritySettings, SubscriptionSettings } from './SettingsTabsPlaceholder';

export const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('conexao');

    const tabs = [
        // { id: 'perfil', label: 'Meu Perfil', icon: User },
        // { id: 'negocio', label: 'Estabelecimento', icon: Store },
        { id: 'conexao', label: 'Conectar dispositivo', icon: QrCode },
        { id: 'usuarios', label: 'Gestão de Usuários', icon: ShieldCheck },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'perfil':
                return <ProfileSettings />;
            case 'negocio':
                return <FirmSettings />;
            case 'conexao':
                return <DeviceConnectionSettings />;
            case 'notificacoes':
                return <NotificationSettings />;
            case 'seguranca':
                return <SecuritySettings />;
            case 'assinatura':
                return <SubscriptionSettings />;
            case 'usuarios':
                return <AdminPanelPage />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Configurações</h1>
                <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie sua conta e preferências do sistema.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Navigation Tabs */}
                <aside className="lg:w-64 space-y-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all",
                                activeTab === tab.id
                                    ? "bg-white dark:bg-secondary-900 text-primary-600 dark:text-primary-400 shadow-sm border border-secondary-200 dark:border-secondary-800"
                                    : "text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100/50 dark:hover:bg-secondary-800/50"
                            )}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </aside>

                {/* Content Area */}
                <div className="flex-1 max-w-4xl">
                    <Card padding="lg" className="min-h-[500px] relative overflow-hidden">
                        <div key={activeTab} className="animate-in fade-in duration-300">
                            {renderTabContent()}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
