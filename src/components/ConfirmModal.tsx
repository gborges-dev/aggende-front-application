import { forwardRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { Modal, type DialogBaseRef } from './Modal';

interface ConfirmModalProps {
    title?: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isLoading?: boolean;
    tone?: 'danger' | 'warning' | 'neutral';
    onConfirm: () => void;
    onCancel?: () => void;
}

const toneStyles = {
    danger: 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-800 dark:text-red-400',
    warning: 'text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-900/30 dark:border-amber-800 dark:text-amber-400',
    neutral: 'text-secondary-600 bg-secondary-50 border-secondary-200 dark:bg-secondary-800 dark:border-secondary-700 dark:text-secondary-300',
};

export const ConfirmModal = forwardRef<DialogBaseRef, ConfirmModalProps>(({
    title = 'Confirmar ação',
    description,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    isLoading,
    tone = 'danger',
    onConfirm,
    onCancel,
}, ref) => (
    <Modal ref={ref} title={title} onClose={onCancel} size="sm">
        <div className="space-y-6">
            <div className="flex items-start gap-4">
                <div className={`p-2 rounded-xl border ${toneStyles[tone]}`}>
                    <AlertTriangle size={20} />
                </div>
                <div>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400 font-medium">
                        {description}
                    </p>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                <Button variant="ghost" onClick={onCancel} disabled={isLoading}>
                    {cancelLabel}
                </Button>
                <Button variant="primary" onClick={onConfirm} isLoading={isLoading}>
                    {confirmLabel}
                </Button>
            </div>
        </div>
    </Modal>
));

ConfirmModal.displayName = 'ConfirmModal';
