import { type ReactNode, useState } from 'react';
import {
    Calendar,
    LayoutDashboard,
    Users,
    User,
    Settings,
    LogOut,
    Menu,
    Bell,
    Tag,
    Sun,
    Moon,
    Store
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../features/auth/authStore';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../utils/cn';

interface AppLayoutProps {
    children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user, logout } = useAuthStore();
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
        { icon: Calendar, label: 'Agendamentos', href: '/appointments' },
        { icon: Tag, label: 'Serviços', href: '/services' },
        { icon: User, label: 'Equipe', href: '/providers' },
        { icon: Users, label: 'Clientes', href: '/customers' },
        { icon: Settings, label: 'Configurações', href: '/settings' },
    ];

    return (
        <div className="h-screen bg-secondary-50 dark:bg-secondary-950 flex overflow-hidden transition-colors duration-300">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-secondary-900 dark:bg-black text-white transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="h-full flex flex-col p-6">
                    <div className="flex items-center gap-3 mb-10 px-2">
                        <div className="bg-primary-500 p-1.5 rounded-lg">
                            <Calendar className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight font-sans">Aggende</span>
                    </div>

                    <nav className="flex-1 space-y-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.label}
                                to={item.href}
                                onClick={() => setIsSidebarOpen(false)}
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
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors font-medium mt-auto"
                    >
                        <LogOut size={20} />
                        Sair
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white dark:bg-secondary-900 border-b border-secondary-200 dark:border-secondary-800 flex items-center justify-between px-4 lg:px-8 transition-colors">
                    <button
                        className="lg:hidden p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="flex items-center gap-2 ml-4">
                        <Store size={20} className="text-primary-500" />
                        <span className="text-secondary-900 dark:text-white font-black uppercase tracking-widest text-sm hidden sm:block transition-colors">
                            Barbearia do Seu Joãozinho
                        </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg transition-colors"
                            title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
                        >
                            {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
                        </button>

                        <button className="p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg relative">
                            <Bell size={22} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-secondary-900" />
                        </button>

                        <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-secondary-200 dark:border-secondary-800">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-secondary-900 dark:text-white leading-none mb-1">{user?.name}</p>
                                <p className="text-xs font-medium text-secondary-500 dark:text-secondary-400 leading-none capitalize">{user?.role === 'admin' ? 'Administrador' : user?.role}</p>
                            </div>
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-200 dark:border-primary-800 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold overflow-hidden">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    user?.name?.[0]
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-auto p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};
