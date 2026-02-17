import { Calendar, LayoutDashboard, Users, User, Settings, LogOut, Tag, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../utils/cn';
import AggendeLogo from '../assets/logos/Logo-v1-Colorida-RGB.svg';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onLogout: () => void;
}

export const Sidebar = ({ isOpen, onClose, onLogout }: SidebarProps) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
        { icon: Calendar, label: 'Agendamentos', href: '/appointments' },
        { icon: Tag, label: 'Serviços', href: '/services' },
        { icon: User, label: 'Equipe', href: '/providers' },
        { icon: Users, label: 'Clientes', href: '/customers' },
        { icon: Settings, label: 'Configurações', href: '/settings' },
    ];

    return (
        <aside
            className={cn(
                "fixed inset-y-0 left-0 z-50 bg-secondary-900 dark:bg-black text-white transition-all duration-300 ease-in-out lg:relative overflow-hidden",
                isOpen
                    ? "translate-x-0 w-64 shadow-xl lg:shadow-none"
                    : "-translate-x-full w-64 lg:w-0 lg:translate-x-0"
            )}
        >
            <div className="h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-6">
                    <img src={AggendeLogo} alt="Aggende-Logo" />
                    <button
                        onClick={onClose}
                        className="lg:hidden p-2 rounded-lg hover:bg-secondary-800 text-secondary-400 hover:text-white transition-colors"
                        aria-label="Fechar menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.href}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium",
                                isActive
                                    ? "bg-primary-600 text-white shadow-md shadow-primary-900/20"
                                    : "text-secondary-400 hover:text-white hover:bg-secondary-800"
                            )}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors font-medium mt-auto"
                >
                    <LogOut size={20} />
                    Sair
                </button>
            </div>
        </aside>
    );
};
