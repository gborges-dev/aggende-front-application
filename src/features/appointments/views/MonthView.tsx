
import { format, isSameDay, isSameMonth } from 'date-fns';
import { cn } from '../../../utils/cn';
import { Skeleton } from '../../../components/Skeleton';
import type { Event } from '../../../types/schedule.types';

interface MonthViewProps {
    calendarDays: Date[];
    monthStart: Date;
    isLoading: boolean;
    getAppointmentsForDay: (day: Date) => Event[];
    onOpenForm: (date: string) => void;
    onOpenDetails: (app: Event) => void;
}

export const MonthView = ({
    calendarDays,
    monthStart,
    isLoading,
    getAppointmentsForDay,
    onOpenForm,
    onOpenDetails
}: MonthViewProps) => {
    return (
        <div className="grid grid-cols-7 border-collapse">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                <div key={day} className="sticky top-0 z-20 py-3 text-center text-xs font-bold text-secondary-400 dark:text-secondary-500 border-b border-secondary-100 dark:border-secondary-800 uppercase tracking-widest bg-white/90 dark:bg-secondary-900/90 backdrop-blur-sm">
                    {day}
                </div>
            ))}

            {calendarDays.map((day, idx) => {
                const appointments = getAppointmentsForDay(day);
                const isToday = isSameDay(day, new Date());
                const isCurrentMonth = isSameMonth(day, monthStart);

                return (
                    <div
                        key={idx}
                        onClick={() => onOpenForm(format(day, 'yyyy-MM-dd'))}
                        className={cn(
                            "min-h-[130px] border-b border-r border-secondary-100 dark:border-secondary-800 p-2 transition-all duration-300 hover:bg-primary-50/20 dark:hover:bg-primary-900/5 cursor-pointer group relative",
                            !isCurrentMonth && "bg-secondary-50/30 dark:bg-black/10 text-secondary-300 dark:text-secondary-600",
                            idx % 7 === 6 && "border-r-0"
                        )}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className={cn(
                                "text-sm font-black flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-300",
                                isToday
                                    ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-110"
                                    : "text-secondary-600 dark:text-secondary-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30"
                            )}>
                                {format(day, 'd')}
                            </span>
                            {appointments.length > 0 && (
                                <span className="text-[10px] font-bold text-secondary-400 dark:text-secondary-500 bg-secondary-100 dark:bg-secondary-800 px-1.5 py-0.5 rounded-md">
                                    {appointments.length}
                                </span>
                            )}
                        </div>

                        <div className="space-y-1.5 overflow-y-auto max-h-[90px] scrollbar-hide pr-0.5">
                            {isLoading ? (
                                <div className="space-y-1">
                                    <Skeleton className="h-4 w-full rounded-md" />
                                    <Skeleton className="h-4 w-3/4 rounded-md" />
                                </div>
                            ) : appointments.map(app => (
                                <div
                                    key={app.id}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onOpenDetails(app);
                                    }}
                                    className={cn(
                                        "text-[9px] p-2 rounded-lg border shadow-sm truncate font-bold cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:shadow-md hover:z-10 relative overflow-hidden group/item",
                                        app.status === 'CONFIRMED'
                                            ? "bg-emerald-500/90 backdrop-blur-sm text-white border-emerald-400 shadow-emerald-500/20"
                                            : app.status === 'CANCELLED'
                                                ? "bg-secondary-100 dark:bg-secondary-800 text-secondary-400 border-secondary-200 dark:border-secondary-700 line-through opacity-60"
                                                : "bg-amber-400 text-amber-950 border-amber-300 shadow-amber-500/20"
                                    )}
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span className="opacity-70 tabular-nums shrink-0">{app.time}</span>
                                        <span className="truncate">{app.customer}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="absolute inset-0 border-2 border-primary-500/0 group-hover:border-primary-500/10 pointer-events-none transition-all duration-300" />
                    </div>
                );
            })}
        </div>
    );
};
