import { Bell, Sun, Moon, Store, PanelLeft } from 'lucide-react';

interface TopbarProps {
    onMenuClick: () => void;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    userName?: string;
    userRole?: string;
    userAvatar?: string;
}

export const Topbar = ({ onMenuClick, theme, onToggleTheme, userName, userRole, userAvatar }: TopbarProps) => {
    return (
        <header className="h-16 bg-white dark:bg-secondary-900 border-b border-secondary-200 dark:border-secondary-800 flex items-center justify-between px-4 lg:px-8 transition-colors">
            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    onClick={onMenuClick}
                    className="p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg transition-colors"
                    aria-label="Abrir menu"
                >
                    <PanelLeft size={20} />
                </button>

                <div className="flex items-center gap-2 ml-4">
                    <Store size={20} className="text-primary-500" />
                    <span className="text-secondary-900 dark:text-white font-black uppercase tracking-widest text-sm hidden sm:block transition-colors">
                        Barbearia do Seu Joãozinho
                    </span>
                </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    onClick={onToggleTheme}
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
                        <p className="text-sm font-bold text-secondary-900 dark:text-white leading-none mb-1">{userName}</p>
                        <p className="text-xs font-medium text-secondary-500 dark:text-secondary-400 leading-none capitalize">{userRole === 'admin' ? 'Administrador' : userRole}</p>
                    </div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-200 dark:border-primary-800 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold overflow-hidden">
                        {userAvatar ? (
                            <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
                        ) : (
                            userName?.[0]
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
