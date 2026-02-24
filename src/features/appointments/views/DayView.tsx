
import { format } from 'date-fns';
import { Plus } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { Skeleton } from '../../../components/Skeleton';
import { type Event, appointmentStatusTranslations } from '../../../types/schedule.types';

interface DayViewProps {
    currentDate: Date;
    hours: Date[];
    isLoading: boolean;
    getAppointmentsForDay: (day: Date) => Event[];
    onOpenForm: (date: string, time: string) => void;
    onOpenDetails: (app: Event) => void;
}

export const DayView = ({
    currentDate,
    hours,
    isLoading,
    getAppointmentsForDay,
    onOpenForm,
    onOpenDetails
}: DayViewProps) => {
    return (
        <div className="flex flex-col">
            {hours.map(hour => {
                const appointments = getAppointmentsForDay(currentDate).filter(app => {
                    const [appHour] = app.time.split(':');
                    return parseInt(appHour) === hour.getHours();
                });

                return (
                    <div key={hour.toString()} className="flex border-b border-secondary-100 dark:border-secondary-800 group transition-colors relative"
                    >
                        <div className="w-24 py-10 px-6 text-right text-xs font-black text-secondary-400 dark:text-secondary-500 border-r border-secondary-100 dark:border-secondary-800 bg-secondary-50/5 dark:bg-black/5 shrink-0 transition-colors group-hover:text-primary-500">
                            {format(hour, 'HH:mm')}
                        </div>
                        <div className="flex-1 p-3 flex flex-col gap-3 min-h-[100px] bg-white dark:bg-transparent transition-colors group-hover:bg-primary-50/5">
                            {isLoading ? (
                                <Skeleton className="h-full w-full rounded-2xl" />
                            ) : appointments.length > 0 ? (
                                appointments.map(app => (
                                    <div
                                        key={app.id}
                                        onClick={() => onOpenDetails(app)}
                                        className={cn(
                                            "p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] group/card relative overflow-hidden",
                                            app.status === 'CONFIRMED'
                                                ? "bg-white dark:bg-secondary-900 border-l-8 border-l-emerald-500 border-y border-r border-secondary-200 dark:border-secondary-800 shadow-emerald-500/5"
                                                : app.status === 'CANCELLED'
                                                    ? "bg-secondary-50/50 dark:bg-secondary-900/50 border-secondary-200 dark:border-secondary-800 opacity-60"
                                                    : "bg-white dark:bg-secondary-900 border-l-8 border-l-amber-500 border-y border-r border-secondary-200 dark:border-secondary-800 shadow-amber-500/5"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={cn(
                                                "w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg",
                                                app.status === 'CONFIRMED' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" :
                                                    app.status === 'CANCELLED' ? "bg-secondary-100 text-secondary-400" :
                                                        "bg-amber-50 text-amber-600 dark:bg-amber-900/20"
                                            )}>
                                                {app.customer.charAt(0)}
                                            </div>
                                            <div>
                                                <p className={cn("text-base font-black text-secondary-900 dark:text-white", app.status === 'CANCELLED' && 'line-through')}>{app.customer}</p>
                                                <p className="text-xs font-bold text-secondary-500 uppercase tracking-widest">{app.service}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="text-sm font-black text-secondary-900 dark:text-white tabular-nums">{app.time}</p>
                                                <p className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest">Início</p>
                                            </div>
                                            <div className={cn(
                                                app.status === 'CONFIRMED' ? "status-confirmed-badge" :
                                                    app.status === 'CANCELLED' ? "bg-red-100 text-red-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" :
                                                        "status-pending-badge"
                                            )}>
                                                {appointmentStatusTranslations[app.status]}
                                            </div>
                                        </div>

                                        <div className="absolute inset-0 bg-primary-500/0 group-hover/card:bg-primary-500/[0.02] pointer-events-none transition-colors duration-300" />
                                    </div>
                                ))
                            ) : (
                                <div
                                    onClick={() => onOpenForm(format(currentDate, 'yyyy-MM-dd'), format(hour, 'HH:mm'))}
                                    className="h-full border-2 border-dashed border-secondary-100 dark:border-secondary-800 rounded-2xl flex items-center justify-center bg-secondary-50/30 dark:bg-secondary-900/10 cursor-pointer hover:border-primary-400/50 hover:bg-primary-50/30 dark:hover:border-primary-700/50 dark:hover:bg-primary-900/20 transition-all duration-300 group/new"
                                >
                                    <div className="flex items-center gap-2 text-secondary-300 dark:text-secondary-600 group-hover/new:text-primary-500 transition-colors">
                                        <Plus size={16} className="transition-transform group-hover/new:rotate-90 duration-300" />
                                        <span className="text-xs font-black uppercase tracking-[0.2em]">+ Agendar</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
