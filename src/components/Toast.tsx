import { useEffect, useState, useCallback, createContext, useContext, type ReactNode } from 'react';
import { X, Bell, CheckCircle, XCircle, Info } from 'lucide-react';
import { cn } from '../utils/cn';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface Toast {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number; // ms, default 6000
}

interface ToastContextValue {
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used inside a ToastProvider');
    return ctx;
};

// ─── Individual Toast item ───────────────────────────────────────────────────

const iconMap: Record<ToastType, React.ReactNode> = {
    info: <Info size={18} />,
    success: <CheckCircle size={18} />,
    warning: <Bell size={18} />,
    error: <XCircle size={18} />,
};

const colorMap: Record<ToastType, string> = {
    info: 'border-blue-300 bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-100',
    success: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-100',
    warning: 'border-amber-300 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-100',
    error: 'border-red-300 bg-red-50 text-red-900 dark:bg-red-950/60 dark:border-red-700 dark:text-red-100',
};

const iconColorMap: Record<ToastType, string> = {
    info: 'text-blue-500',
    success: 'text-emerald-500',
    warning: 'text-amber-500',
    error: 'text-red-500',
};

const progressColorMap: Record<ToastType, string> = {
    info: 'bg-blue-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    error: 'bg-red-400',
};

interface ToastItemProps {
    toast: Toast;
    onRemove: (id: string) => void;
}

const ToastItem = ({ toast, onRemove }: ToastItemProps) => {
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(100);
    const duration = toast.duration ?? 6000;

    useEffect(() => {
        // Trigger enter animation
        const enterTimer = setTimeout(() => setVisible(true), 10);
        return () => clearTimeout(enterTimer);
    }, []);

    useEffect(() => {
        // Progress bar
        const step = 100 / (duration / 100);
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev <= 0) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - step;
            });
        }, 100);

        // Auto dismiss
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(() => onRemove(toast.id), 350);
        }, duration);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [toast.id, duration, onRemove]);

    const handleClose = () => {
        setVisible(false);
        setTimeout(() => onRemove(toast.id), 350);
    };

    return (
        <div
            className={cn(
                'relative w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border shadow-xl overflow-hidden',
                'transition-all duration-350 ease-out',
                colorMap[toast.type],
                visible
                    ? 'opacity-100 translate-x-0 scale-100'
                    : 'opacity-0 translate-x-8 scale-95'
            )}
        >
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 backdrop-blur-sm pointer-events-none" />

            <div className="relative flex items-start gap-3 p-4">
                {/* Icon */}
                <div className={cn('mt-0.5 shrink-0', iconColorMap[toast.type])}>
                    {iconMap[toast.type]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold leading-snug">{toast.title}</p>
                    {toast.message && (
                        <p className="text-xs mt-0.5 opacity-80 leading-relaxed">{toast.message}</p>
                    )}
                </div>

                {/* Close button */}
                <button
                    onClick={handleClose}
                    className="shrink-0 -mt-0.5 -mr-0.5 p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                >
                    <X size={14} />
                </button>
            </div>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/10">
                <div
                    className={cn('h-full transition-all duration-100 ease-linear', progressColorMap[toast.type])}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};

// ─── Toast Container ─────────────────────────────────────────────────────────

interface ToastContainerProps {
    toasts: Toast[];
    onRemove: (id: string) => void;
}

const ToastContainer = ({ toasts, onRemove }: ToastContainerProps) => {
    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 items-end pointer-events-none">
            {toasts.map(toast => (
                <div key={toast.id} className="pointer-events-auto">
                    <ToastItem toast={toast} onRemove={onRemove} />
                </div>
            ))}
        </div>
    );
};

// ─── Provider ────────────────────────────────────────────────────────────────

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        setToasts(prev => [...prev, { ...toast, id }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} onRemove={removeToast} />
        </ToastContext.Provider>
    );
};
