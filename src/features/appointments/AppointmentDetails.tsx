
import { useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
    Calendar,
    Clock,
    User,
    FileText,
    CheckCircle,
    XCircle,
    Edit
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { type Event, type AppointmentStatus, appointmentStatusTranslations } from '../../types/schedule.types';

interface AppointmentDetailsProps {
    appointment: Event;
    onClose: () => void;
    onStatusChange: (id: string, status: AppointmentStatus) => Promise<void>;
    onReschedule: (id: string, date: string, time: string) => Promise<void>;
    onCancel: (id: string) => Promise<void>;
}

export const AppointmentDetails = ({
    appointment,
    onClose,
    onStatusChange,
    onReschedule,
    onCancel
}: AppointmentDetailsProps) => {
    const [isRescheduling, setIsRescheduling] = useState(false);
    const [newDate, setNewDate] = useState(appointment.date);
    const [newTime, setNewTime] = useState(appointment.time);
    const [isLoading, setIsLoading] = useState(false);

    const handleRescheduleSubmit = async () => {
        setIsLoading(true);
        try {
            await onReschedule(appointment.id, newDate, newTime);
            setIsRescheduling(false);
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusUpdate = async (status: AppointmentStatus) => {
        setIsLoading(true);
        try {
            if (status === 'CANCELLED') {
                await onCancel(appointment.id);
            } else {
                await onStatusChange(appointment.id, status);
            }
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {!isRescheduling ? (
                <>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                            <div className="flex items-center gap-2 text-secondary-500 mb-1">
                                <User size={16} />
                                <span className="text-xs font-bold uppercase tracking-wider">Cliente</span>
                            </div>
                            <p className="font-bold text-secondary-900 dark:text-white truncate">
                                {appointment.customer}
                            </p>
                        </div>
                        <div className="p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                            <div className="flex items-center gap-2 text-secondary-500 mb-1">
                                <FileText size={16} />
                                <span className="text-xs font-bold uppercase tracking-wider">Serviço</span>
                            </div>
                            <p className="font-bold text-secondary-900 dark:text-white truncate">
                                {appointment.service}
                            </p>
                        </div>
                        <div className="p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                            <div className="flex items-center gap-2 text-secondary-500 mb-1">
                                <Calendar size={16} />
                                <span className="text-xs font-bold uppercase tracking-wider">Data</span>
                            </div>
                            <p className="font-bold text-secondary-900 dark:text-white">
                                {format(new Date(appointment.date), "dd 'de' MMMM", { locale: ptBR })}
                            </p>
                        </div>
                        <div className="p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                            <div className="flex items-center gap-2 text-secondary-500 mb-1">
                                <Clock size={16} />
                                <span className="text-xs font-bold uppercase tracking-wider">Horário</span>
                            </div>
                            <p className="font-bold text-secondary-900 dark:text-white">
                                {appointment.time}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-secondary-200 dark:border-secondary-700 rounded-lg">
                        <span className="text-sm font-medium text-secondary-600 dark:text-secondary-400">Status</span>
                        <div className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${appointment.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-800' :
                            appointment.status === 'SCHEDULED' ? 'bg-amber-100 text-amber-800' :
                                appointment.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                                    'bg-secondary-100 text-secondary-800'
                            }`}>
                            {appointmentStatusTranslations[appointment.status]}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 pt-2">
                        {appointment.status !== 'CANCELLED' && (
                            <Button
                                variant="outline"
                                className="w-full justify-center"
                                onClick={() => setIsRescheduling(true)}
                            >
                                <Edit size={16} className="mr-2" />
                                Remarcar
                            </Button>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                            {appointment.status !== 'CONFIRMED' && appointment.status !== 'CANCELLED' && (
                                <Button
                                    className="w-full justify-center bg-emerald-600 hover:bg-emerald-700 text-white"
                                    onClick={() => handleStatusUpdate('CONFIRMED')}
                                    isLoading={isLoading}
                                >
                                    <CheckCircle size={16} className="mr-2" />
                                    Confirmar
                                </Button>
                            )}

                            {appointment.status !== 'CANCELLED' && (
                                <Button
                                    variant="ghost"
                                    className="w-full justify-center text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    onClick={() => handleStatusUpdate('CANCELLED')}
                                    isLoading={isLoading}
                                >
                                    <XCircle size={16} className="mr-2" />
                                    Cancelar
                                </Button>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            type="date"
                            label="Nova Data"
                            value={newDate}
                            onChange={(e) => setNewDate(e.target.value)}
                        />
                        <Input
                            type="time"
                            label="Novo Horário"
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button
                            variant="ghost"
                            onClick={() => setIsRescheduling(false)}
                            disabled={isLoading}
                        >
                            Voltar
                        </Button>
                        <Button
                            onClick={handleRescheduleSubmit}
                            isLoading={isLoading}
                        >
                            Salvar
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};
