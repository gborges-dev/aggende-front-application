import { type ReactNode, forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

export type DialogBaseRef = {
    open: () => void;
    close: () => void;
    toggle: () => void;
    isOpen: () => boolean;
};

interface ModalProps {
    isOpen?: boolean;
    onClose?: () => void;
    onOpenChange?: (isOpen: boolean) => void;
    title: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal = forwardRef<DialogBaseRef, ModalProps>(({ isOpen, onClose, onOpenChange, title, children, size = 'md' }, ref) => {
    const [internalOpen, setInternalOpen] = useState(false);
    const resolvedOpen = isOpen ?? internalOpen;

    const handleOpenChange = (nextOpen: boolean) => {
        if (isOpen === undefined) {
            setInternalOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
        if (!nextOpen) {
            onClose?.();
        }
    };

    useImperativeHandle(ref, () => ({
        open: () => handleOpenChange(true),
        close: () => handleOpenChange(false),
        toggle: () => handleOpenChange(!resolvedOpen),
        isOpen: () => resolvedOpen,
    }), [resolvedOpen, isOpen, onOpenChange, onClose]);

    useEffect(() => {
        if (resolvedOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [resolvedOpen]);

    if (!resolvedOpen) return null;

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
    };

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-secondary-900/60 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={() => handleOpenChange(false)}
            />

            {/* Content */}
            <div
                className={cn(
                    "relative w-full bg-white dark:bg-secondary-900 rounded-2xl shadow-2xl animate-in zoom-in-95 fade-in duration-200 flex flex-col max-h-[90vh]",
                    sizes[size]
                )}
            >
                <div className="flex items-center justify-between p-6 border-b border-secondary-100 dark:border-secondary-800">
                    <h2 className="text-xl font-bold text-secondary-900 dark:text-white">{title}</h2>
                    <button
                        onClick={() => handleOpenChange(false)}
                        className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-200 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
});
