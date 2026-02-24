
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, MoreVertical } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { Skeleton } from '../../../components/Skeleton';
import type { Event } from '../../../types/schedule.types';
import { appointmentStatusTranslations } from '../../../types/schedule.types';

interface ListViewProps {
    events: Event[];
    isLoading: boolean;
    onOpenDetails: (app: Event) => void;
}

export const ListView = ({
    events,
    isLoading,
    onOpenDetails
}: ListViewProps) => {
    return (
        <div className="divide-y divide-secondary-100 dark:divide-secondary-800">
            {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                    <div key={i} className="p-4 px-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Skeleton className="w-[60px] h-[52px] rounded-lg" />
                            <div>
                                <Skeleton className="h-4 w-40 mb-2" />
                                <Skeleton className="h-3 w-32" />
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-5 w-20 rounded-full" />
                            <Skeleton className="h-8 w-8 rounded-full" />
                        </div>
                    </div>
                ))
            ) : events.length > 0 ? (
                events.map(app => (
                    <div
                        key={app.id}
                        onClick={() => onOpenDetails(app)}
                        className="p-4 px-6 flex items-center justify-between hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors cursor-pointer"
                    >
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "flex flex-col items-center justify-center min-w-[64px] p-2 rounded-xl transition-colors",
                                app.status === 'CANCELLED'
                                    ? "bg-red-50 dark:bg-red-900/10 text-red-400"
                                    : "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
                            )}>
                                {(() => {
                                    const datePart = (app?.date || '').includes('T') ? app.date.split('T')[0] : (app?.date || '');
                                    if (!datePart) return null;
                                    const [year, month, day] = datePart.split('-').map(Number);
                                    const safeDate = new Date(year, month - 1, day);
                                    return (
                                        <>
                                            <span className="text-[10px] font-black uppercase tracking-widest opacity-70">
                                                {format(safeDate, 'MMM', { locale: ptBR })}
                                            </span>
                                            <span className="text-2xl font-black leading-none tabular-nums">
                                                {format(safeDate, 'dd')}
                                            </span>
                                        </>
                                    );
                                })()}
                            </div>
                            <div>
                                <h4 className={cn("font-bold text-secondary-900 dark:text-white", app.status === 'CANCELLED' && "line-through opacity-70")}>{app.customer}</h4>
                                <div className="flex items-center gap-3 text-sm text-secondary-500 dark:text-secondary-400 font-medium">
                                    <span className="flex items-center gap-1"><Clock size={14} /> {app.time}</span>
                                    <span className="flex items-center gap-1 uppercase text-xs font-bold tracking-wider">{app.service}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className={cn(
                                app.status === 'CONFIRMED' ? "status-confirmed-badge" :
                                    app.status === 'CANCELLED' ? "bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase" :
                                        "status-pending-badge"
                            )}>
                                {appointmentStatusTranslations[app.status]}
                            </div>
                            <button className="p-1.5 rounded-full hover:bg-secondary-200 text-secondary-400 transition-colors">
                                <MoreVertical size={18} />
                            </button>
                        </div>
                    </div>
                ))
            ) : (
                <div className="p-12 text-center text-secondary-500 font-medium">
                    Nenhum agendamento encontrado para este período.
                </div>
            )}
        </div>
    );
};
