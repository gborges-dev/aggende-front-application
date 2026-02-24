
import { format, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '../../../utils/cn';
import { Skeleton } from '../../../components/Skeleton';
import type { Event } from '../../../types/schedule.types';

interface WeekViewProps {
    weekDays: Date[];
    hours: Date[];
    isLoading: boolean;
    getAppointmentsForDay: (day: Date) => Event[];
    onOpenForm: (date: string, time: string) => void;
    onOpenDetails: (app: Event) => void;
}

export const WeekView = ({
    weekDays,
    hours,
    isLoading,
    getAppointmentsForDay,
    onOpenForm,
    onOpenDetails
}: WeekViewProps) => {
    return (
        <div className="grid grid-cols-8 border-collapse">
            <div className="sticky top-0 z-20 border-b border-r border-secondary-100 dark:border-secondary-800 bg-secondary-50/90 dark:bg-secondary-900/90 backdrop-blur-sm" />
            {weekDays.map(day => (
                <div key={day.toString()} className={cn(
                    "sticky top-0 z-20 py-3 text-center border-b border-r border-secondary-100 dark:border-secondary-800 last:border-r-0 backdrop-blur-sm",
                    isSameDay(day, new Date()) ? "bg-primary-50/90 dark:bg-primary-900/40" : "bg-white/90 dark:bg-secondary-900/90"
                )}>
                    <p className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest">{format(day, 'EEE', { locale: ptBR })}</p>
                    <p className={cn(
                        "text-lg font-black",
                        isSameDay(day, new Date()) ? "text-primary-600 dark:text-primary-400" : "text-secondary-900 dark:text-white"
                    )}>{format(day, 'dd')}</p>
                </div>
            ))}

            {hours.map(hour => (
                <div key={hour.toString()} className="contents">
                    <div className="py-4 px-2 text-right text-[10px] font-bold text-secondary-400 dark:text-secondary-500 border-b border-r border-secondary-100 dark:border-secondary-800 bg-secondary-50/10 dark:bg-black/10">
                        {format(hour, 'HH:mm')}
                    </div>
                    {weekDays.map(day => {
                        const appointments = getAppointmentsForDay(day).filter(app => {
                            const [appHour] = app.time.split(':');
                            return parseInt(appHour) === hour.getHours();
                        });

                        return (
                            <div
                                key={day.toString() + hour.toString()}
                                onClick={() => onOpenForm(format(day, 'yyyy-MM-dd'), format(hour, 'HH:mm'))}
                                className="border-b border-r border-secondary-100 dark:border-secondary-800 p-1.5 min-h-[70px] last:border-r-0 hover:bg-primary-50/10 dark:hover:bg-primary-900/5 transition-colors cursor-pointer group relative"
                            >
                                {isLoading ? (
                                    <Skeleton className="h-full w-full rounded-lg" />
                                ) : (
                                    <div className="space-y-1.5 overflow-y-auto max-h-[100px] scrollbar-hide pr-0.5">
                                        {appointments.map(app => (
                                            <div
                                                key={app.id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onOpenDetails(app);
                                                }}
                                                className={cn(
                                                    "text-[10px] p-2 rounded-xl border shadow-sm truncate font-bold cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md relative overflow-hidden",
                                                    app.status === 'CONFIRMED'
                                                        ? "bg-emerald-500/90 backdrop-blur-sm text-white border-emerald-400"
                                                        : app.status === 'CANCELLED'
                                                            ? "bg-secondary-100 dark:bg-secondary-800 text-secondary-400 border-secondary-200 dark:border-secondary-700 line-through opacity-60"
                                                            : "bg-amber-400 text-amber-950 border-amber-300"
                                                )}
                                            >
                                                <div className="flex flex-col gap-0.5">
                                                    <span className="opacity-70 tabular-nums text-[8px] uppercase tracking-wider">{app.time}</span>
                                                    <span className="truncate">{app.customer}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-primary-500/0 group-hover:bg-primary-500/10 transition-all duration-300" />
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};
