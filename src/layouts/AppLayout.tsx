import { type ReactNode, useState } from 'react';
import { useAuthStore } from '../features/auth/authStore';
import { useTheme } from '../hooks/useTheme';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { MobileSidebarOverlay } from '../components/MobileSidebarOverlay';

interface AppLayoutProps {
    children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
    // Inicia aberto em telas grandes (>= 1024px), fechado em mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth >= 1024);
    const { user, logout } = useAuthStore();
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="h-screen bg-secondary-50 dark:bg-secondary-950 flex overflow-hidden transition-colors duration-300">
            <MobileSidebarOverlay
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                onLogout={logout}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Topbar
                    onMenuClick={() => setIsSidebarOpen(prev => !prev)}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    userName={user?.name}
                    userRole={user?.role}
                    userAvatar={user?.avatar}
                />

                <main className="flex-1 overflow-auto p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};
