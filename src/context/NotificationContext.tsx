import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from 'react';

export interface AppNotification {
    id: string;
    title: string;
    message?: string;
    type: 'info' | 'warning' | 'success' | 'error';
    read: boolean;
    createdAt: Date;
}

interface NotificationContextValue {
    notifications: AppNotification[];
    unreadCount: number;
    addNotification: (n: Omit<AppNotification, 'id' | 'read' | 'createdAt'>) => void;
    markAllRead: () => void;
    markRead: (id: string) => void;
    remove: (id: string) => void;
    clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

export const useNotifications = () => {
    const ctx = useContext(NotificationContext);
    if (!ctx) throw new Error('useNotifications must be used inside NotificationProvider');
    return ctx;
};

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<AppNotification[]>([]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const addNotification = useCallback(
        (n: Omit<AppNotification, 'id' | 'read' | 'createdAt'>) => {
            const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            setNotifications(prev => [{ ...n, id, read: false, createdAt: new Date() }, ...prev]);
        },
        [],
    );

    const markRead = useCallback((id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }, []);

    const markAllRead = useCallback(() => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }, []);

    const remove = useCallback((id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    const clearAll = useCallback(() => setNotifications([]), []);

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAllRead, markRead, remove, clearAll }}>
            {children}
        </NotificationContext.Provider>
    );
};
