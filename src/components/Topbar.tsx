import { useState, useRef, useEffect } from 'react';
import {
    Bell,
    Sun,
    Moon,
    Store,
    PanelLeft,
    BellOff,
    Check,
    CheckCheck,
    Trash2,
    Info,
    AlertTriangle,
    CheckCircle,
    XCircle,
    X,
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useNotifications, type AppNotification } from '../context/NotificationContext';
import { formatDistanceToNowStrict } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// ─── Notification icon per type ───────────────────────────────────────────────
const TYPE_ICON: Record<AppNotification['type'], React.ReactNode> = {
    info: <Info size={15} />,
    warning: <AlertTriangle size={15} />,
    success: <CheckCircle size={15} />,
    error: <XCircle size={15} />,
};

const TYPE_COLOR: Record<AppNotification['type'], string> = {
    info: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    warning: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
    success: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    error: 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
};

// ─── Single notification row ──────────────────────────────────────────────────
const NotificationItem = ({ n, onRead, onRemove }: {
    n: AppNotification;
    onRead: (id: string) => void;
    onRemove: (id: string) => void;
}) => (
    <div
        className={cn(
            'group flex items-start gap-3 px-4 py-3 transition-colors cursor-pointer border-b border-secondary-100 dark:border-secondary-800 last:border-0',
            n.read
                ? 'bg-transparent hover:bg-secondary-50/60 dark:hover:bg-secondary-800/30'
                : 'bg-primary-50/40 dark:bg-primary-950/20 hover:bg-primary-50/70 dark:hover:bg-primary-950/30'
        )}
        onClick={() => !n.read && onRead(n.id)}
    >
        {/* Type icon */}
        <div className={cn('w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5', TYPE_COLOR[n.type])}>
            {TYPE_ICON[n.type]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
            <p className={cn('text-sm leading-snug', n.read ? 'font-medium text-secondary-700 dark:text-secondary-300' : 'font-bold text-secondary-900 dark:text-white')}>
                {n.title}
            </p>
            {n.message && (
                <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-0.5 leading-relaxed line-clamp-2">
                    {n.message}
                </p>
            )}
            <p className="text-[10px] text-secondary-400 dark:text-secondary-600 mt-1 font-medium">
                {formatDistanceToNowStrict(n.createdAt, { addSuffix: true, locale: ptBR })}
            </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            {!n.read && (
                <button
                    title="Marcar como lida"
                    onClick={(e) => { e.stopPropagation(); onRead(n.id); }}
                    className="p-1 rounded-md hover:bg-primary-100 dark:hover:bg-primary-900/30 text-primary-500"
                >
                    <Check size={13} />
                </button>
            )}
            <button
                title="Remover"
                onClick={(e) => { e.stopPropagation(); onRemove(n.id); }}
                className="p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-400"
            >
                <X size={13} />
            </button>
        </div>

        {/* Unread dot */}
        {!n.read && (
            <div className="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-2" />
        )}
    </div>
);

// ─── Notification dropdown ────────────────────────────────────────────────────
const NotificationDropdown = ({ onClose }: { onClose: () => void }) => {
    const { notifications, unreadCount, markAllRead, markRead, remove, clearAll } = useNotifications();

    return (
        <div className="absolute right-0 top-full mt-2 w-[380px] max-w-[calc(100vw-1rem)] bg-white dark:bg-secondary-900 rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 border border-secondary-200 dark:border-secondary-800 z-50 overflow-hidden flex flex-col max-h-[520px]">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-secondary-100 dark:border-secondary-800 shrink-0">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-black text-secondary-900 dark:text-white uppercase tracking-wider">
                        Notificações
                    </h3>
                    {unreadCount > 0 && (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-500 text-white text-[10px] font-black">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1">
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllRead}
                            title="Marcar todas como lidas"
                            className="p-1.5 rounded-lg text-secondary-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                        >
                            <CheckCheck size={16} />
                        </button>
                    )}
                    {notifications.length > 0 && (
                        <button
                            onClick={() => { clearAll(); }}
                            title="Limpar tudo"
                            className="p-1.5 rounded-lg text-secondary-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                        >
                            <Trash2 size={15} />
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-secondary-400 hover:text-secondary-700 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
                    >
                        <X size={15} />
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto flex-1 overscroll-contain">
                {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-14 gap-4 text-secondary-400 dark:text-secondary-600">
                        <div className="w-14 h-14 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center">
                            <BellOff size={26} />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-bold text-secondary-500 dark:text-secondary-400">Nenhuma notificação</p>
                            <p className="text-xs text-secondary-400 dark:text-secondary-600 mt-1">Você está em dia por enquanto!</p>
                        </div>
                    </div>
                ) : (
                    notifications.map(n => (
                        <NotificationItem
                            key={n.id}
                            n={n}
                            onRead={markRead}
                            onRemove={remove}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

// ─── Topbar ───────────────────────────────────────────────────────────────────
interface TopbarProps {
    onMenuClick: () => void;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    userName?: string;
    userRole?: string;
    userAvatar?: string;
}

export const Topbar = ({ onMenuClick, theme, onToggleTheme, userName, userRole, userAvatar }: TopbarProps) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { unreadCount } = useNotifications();

    // Close on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setDropdownOpen(false); };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, []);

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
                {/* Theme toggle */}
                <button
                    onClick={onToggleTheme}
                    className="p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg transition-colors"
                    title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
                >
                    {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
                </button>

                {/* Notification bell */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen(prev => !prev)}
                        className={cn(
                            'p-2 rounded-lg transition-colors relative',
                            dropdownOpen
                                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800'
                        )}
                        aria-label="Notificações"
                    >
                        <Bell size={22} className={cn(unreadCount > 0 && 'animate-[wiggle_1s_ease-in-out_infinite]')} />

                        {/* Unread badge */}
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-0.5 flex items-center justify-center bg-red-500 text-white text-[9px] font-black rounded-full border-2 border-white dark:border-secondary-900 leading-none">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </button>

                    {dropdownOpen && (
                        <NotificationDropdown onClose={() => setDropdownOpen(false)} />
                    )}
                </div>

                {/* User info */}
                <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-secondary-200 dark:border-secondary-800">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-secondary-900 dark:text-white leading-none mb-1">{userName}</p>
                        <p className="text-xs font-medium text-secondary-500 dark:text-secondary-400 leading-none capitalize">
                            {userRole === 'admin' ? 'Administrador' : userRole}
                        </p>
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
