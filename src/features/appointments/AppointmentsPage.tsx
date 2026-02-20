
import { useState, useEffect, useRef } from 'react';
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    startOfDay,
    endOfDay,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
    addWeeks,
    subWeeks,
    addDays,
    subDays,
    eachHourOfInterval,
    setHours,
    setMinutes
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useLocation } from 'react-router-dom';
import {
    Calendar as CalendarIcon,
    List,
    ChevronLeft,
    ChevronRight,
    Plus,
    Clock,
    MoreVertical,
    AlertCircle
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Skeleton } from '../../components/Skeleton';
import { Input } from '../../components/Input';
import { CustomerAutocomplete } from '../../components/CustomerAutocomplete';
import { cn } from '../../utils/cn';
import { useSchedule } from '../../hooks/useSchedule';
import { Modal, type DialogBaseRef } from '../../components/Modal';
import { AppointmentForm } from './AppointmentForm';
import { AppointmentDetails } from './AppointmentDetails';
import type { Customer } from '../../types/customer.types';
import type { Event } from '../../types/schedule.types';
import { useAppointmentNotifications } from '../../hooks/useAppointmentNotifications';

export const AppointmentsPage = () => {
    const location = useLocation();
    const [view, setView] = useState<'calendar' | 'list'>('calendar');
    const [calendarMode, setCalendarMode] = useState<'month' | 'week' | 'day'>('month');
    const [currentDate, setCurrentDate] = useState(new Date());

    // Advanced Filters for List View
    const [filterStart, setFilterStart] = useState<string>(
        startOfWeek(new Date(), { locale: ptBR }).toISOString().split('T')[0]
    );
    const [filterEnd, setFilterEnd] = useState<string>(
        endOfWeek(new Date(), { locale: ptBR }).toISOString().split('T')[0]
    );
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [selectedAppointment, setSelectedAppointment] = useState<Event | null>(null);
    const [newEventDate, setNewEventDate] = useState<{ date: string; time?: string } | undefined>(undefined);

    const modalFormRef = useRef<DialogBaseRef>(null);
    const modalDetailsRef = useRef<DialogBaseRef>(null);

    const { events, isLoading, error, fetchEvents, createEvent, updateEvent, cancelEvent } = useSchedule();

    // 🔔 Notificações de agendamentos próximos (≤ 10 min)
    useAppointmentNotifications(events);

    useEffect(() => {
        if (location.state?.view) {
            setView(location.state.view);

            if (location.state.view === 'list' && location.state.filterDate) {
                setFilterStart(location.state.filterDate);
                setFilterEnd(location.state.filterDate);
            }

            if (location.state.view === 'calendar' && location.state.calendarMode) {
                setCalendarMode(location.state.calendarMode);
            }

            if (location.state.filterDate) {
                setCurrentDate(new Date(location.state.filterDate));
            }
        }
    }, [location.state]);

    useEffect(() => {
        let start: string;
        let end: string;

        if (view === 'list' && (filterStart || filterEnd || selectedCustomer)) {
            start = filterStart || '';
            end = filterEnd || '';
        } else {
            if (calendarMode === 'month') {
                start = startOfMonth(currentDate).toISOString().split('T')[0];
                end = endOfMonth(currentDate).toISOString().split('T')[0];
            } else if (calendarMode === 'week') {
                start = startOfWeek(currentDate, { locale: ptBR }).toISOString().split('T')[0];
                end = endOfWeek(currentDate, { locale: ptBR }).toISOString().split('T')[0];
            } else {
                start = startOfDay(currentDate).toISOString().split('T')[0];
                end = endOfDay(currentDate).toISOString().split('T')[0];
            }
        }

        fetchEvents({
            startDate: start,
            endDate: end,
            customerId: selectedCustomer?.id,
            includeCancelled: true
        });
    }, [currentDate, calendarMode, view, filterStart, filterEnd, selectedCustomer, fetchEvents]);

    const navigateNext = () => {
        if (calendarMode === 'month') setCurrentDate(addMonths(currentDate, 1));
        else if (calendarMode === 'week') setCurrentDate(addWeeks(currentDate, 1));
        else setCurrentDate(addDays(currentDate, 1));
    };

    const navigatePrev = () => {
        if (calendarMode === 'month') setCurrentDate(subMonths(currentDate, 1));
        else if (calendarMode === 'week') setCurrentDate(subWeeks(currentDate, 1));
        else setCurrentDate(subDays(currentDate, 1));
    };

    const navigateToday = () => setCurrentDate(new Date());

    const getAppointmentsForDay = (day: Date) => {
        const dateStr = day.toISOString().split('T')[0];
        return events.filter(app => app.date === dateStr);
    };

    const handleCreate = async (data: any) => {
        await createEvent(data);
        modalFormRef.current?.close();
        fetchEvents();
    };

    const handleOpenForm = (date?: string, time?: string) => {
        setNewEventDate(date ? { date, time } : undefined);
        modalFormRef.current?.open();
    };

    const handleOpenDetails = (appointment: any) => {
        setSelectedAppointment(appointment);
        modalDetailsRef.current?.open();
    };

    const monthStart = startOfMonth(currentDate);
    const calendarDays = eachDayOfInterval({
        start: startOfWeek(monthStart),
        end: endOfWeek(endOfMonth(monthStart)),
    });

    const weekDays = eachDayOfInterval({
        start: startOfWeek(currentDate, { locale: ptBR }),
        end: endOfWeek(currentDate, { locale: ptBR }),
    });

    const hours = eachHourOfInterval({
        start: setHours(setMinutes(new Date(), 0), 8),
        end: setHours(setMinutes(new Date(), 0), 20),
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Agendamentos</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie os horários do seu estabelecimento.</p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-800 rounded-lg p-1 flex">
                        <button
                            onClick={() => setView('calendar')}
                            className={cn(
                                "p-1.5 rounded-md transition-all",
                                view === 'calendar' ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 shadow-sm" : "text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300"
                            )}
                        >
                            <CalendarIcon size={20} />
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={cn(
                                "p-1.5 rounded-md transition-all",
                                view === 'list' ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 shadow-sm" : "text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300"
                            )}
                        >
                            <List size={20} />
                        </button>
                    </div>
                    <Button size="sm" className="gap-2" onClick={() => handleOpenForm()}>
                        <Plus size={18} />
                        Novo Agendamento
                    </Button>
                </div>
            </div>

            {error && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-400 flex items-center gap-3">
                    <AlertCircle size={20} />
                    <p className="font-medium">{error}</p>
                </div>
            )}

            {view === 'list' && (
                <Card padding="md" className="bg-white dark:bg-secondary-900 border-secondary-200 dark:border-secondary-800 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div className="md:col-span-1">
                            <label className="block text-xs font-black text-secondary-400 uppercase tracking-widest mb-2">Cliente</label>
                            <CustomerAutocomplete
                                onSelect={setSelectedCustomer}
                                value={selectedCustomer}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-secondary-400 uppercase tracking-widest mb-2">De</label>
                            <Input
                                type="date"
                                value={filterStart}
                                onChange={(e) => setFilterStart(e.target.value)}
                                className="h-[42px]"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-secondary-400 uppercase tracking-widest mb-2">Até</label>
                            <Input
                                type="date"
                                value={filterEnd}
                                onChange={(e) => setFilterEnd(e.target.value)}
                                className="h-[42px]"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="ghost"
                                className="flex-1 text-secondary-500 hover:text-secondary-700 font-bold text-xs uppercase"
                                onClick={() => {
                                    setFilterStart(startOfWeek(new Date(), { locale: ptBR }).toISOString().split('T')[0]);
                                    setFilterEnd(endOfWeek(new Date(), { locale: ptBR }).toISOString().split('T')[0]);
                                    setSelectedCustomer(null);
                                }}
                            >
                                Limpar
                            </Button>
                        </div>
                    </div>
                </Card>
            )}

            <Card padding="none" className="overflow-visible relative min-h-[400px]">
                {/* Header/Navigation */}
                <div className="p-4 border-b border-secondary-100 dark:border-secondary-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <h2 className="text-lg font-bold text-secondary-900 dark:text-white capitalize min-w-[140px]">
                            {calendarMode === 'day'
                                ? format(currentDate, "dd 'de' MMMM", { locale: ptBR })
                                : format(currentDate, 'MMMM yyyy', { locale: ptBR })}
                        </h2>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={navigatePrev}
                                className="p-1.5 rounded-md hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-600 dark:text-secondary-400 transition-colors"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                onClick={navigateNext}
                                className="p-1.5 rounded-md hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-600 dark:text-secondary-400 transition-colors"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                        <button
                            onClick={navigateToday}
                            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 uppercase tracking-wider"
                        >
                            Hoje
                        </button>
                    </div>

                    {view === 'calendar' && (
                        <div className="flex bg-secondary-100 dark:bg-secondary-800 p-1 rounded-lg self-start sm:self-center">
                            {(['month', 'week', 'day'] as const).map((mode) => (
                                <button
                                    key={mode}
                                    onClick={() => setCalendarMode(mode)}
                                    className={cn(
                                        "px-3 py-1 text-xs font-bold rounded-md transition-all uppercase tracking-wider",
                                        calendarMode === mode
                                            ? "bg-white dark:bg-secondary-950 text-primary-600 dark:text-primary-400 shadow-sm"
                                            : "text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-200"
                                    )}
                                >
                                    {mode === 'month' ? 'Mês' : mode === 'week' ? 'Semana' : 'Dia'}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {view === 'calendar' ? (
                    calendarMode === 'month' ? (
                        <div className="grid grid-cols-7 border-collapse">
                            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                                <div key={day} className="py-3 text-center text-xs font-bold text-secondary-400 dark:text-secondary-500 border-b border-secondary-100 dark:border-secondary-800 uppercase tracking-widest">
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
                                        onClick={() => handleOpenForm(day.toISOString().split('T')[0])}
                                        className={cn(
                                            "min-h-[120px] border-b border-r border-secondary-100 p-2 transition-colors hover:bg-secondary-50/50 cursor-pointer",
                                            !isCurrentMonth && "bg-secondary-50/30 text-secondary-300",
                                            idx % 7 === 6 && "border-r-0"
                                        )}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={cn(
                                                "text-sm font-bold flex h-7 w-7 items-center justify-center rounded-full",
                                                isToday ? "bg-primary-500 text-white shadow-md shadow-primary-500/20" : "text-secondary-700"
                                            )}>
                                                {format(day, 'd')}
                                            </span>
                                        </div>

                                        <div className="space-y-1">
                                            {isLoading ? (
                                                <>
                                                    <Skeleton className="h-4 w-full" />
                                                    <Skeleton className="h-4 w-3/4" />
                                                </>
                                            ) : appointments.map(app => (
                                                <div
                                                    key={app.id}
                                                    onClick={() => handleOpenDetails(app)}
                                                    className={cn(
                                                        "text-[10px] p-1.5 rounded-md border shadow-sm truncate font-medium cursor-pointer transition-transform hover:scale-105",
                                                        app.status === 'confirmado'
                                                            ? "bg-emerald-500 text-white border-emerald-600 font-bold"
                                                            : app.status === 'cancelado'
                                                                ? "bg-red-200 text-red-900 border-red-300 line-through opacity-75"
                                                                : "bg-amber-400 text-amber-950 border-amber-500 font-bold"
                                                    )}
                                                >
                                                    <span className="opacity-80">{app.time}</span> {app.customer}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : calendarMode === 'week' ? (
                        <div className="grid grid-cols-8 border-collapse">
                            <div className="border-b border-r border-secondary-100 bg-secondary-50/30" />
                            {weekDays.map(day => (
                                <div key={day.toString()} className={cn(
                                    "py-3 text-center border-b border-r border-secondary-100 dark:border-secondary-800 last:border-r-0",
                                    isSameDay(day, new Date()) ? "bg-primary-50/30 dark:bg-primary-900/10" : ""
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
                                                onClick={() => handleOpenForm(day.toISOString().split('T')[0], format(hour, 'HH:mm'))}
                                                className="border-b border-r border-secondary-100 dark:border-secondary-800 p-1 min-h-[60px] last:border-r-0 hover:bg-secondary-50/30 dark:hover:bg-secondary-800/20 transition-colors cursor-pointer"
                                            >
                                                {isLoading ? (
                                                    <Skeleton className="h-full w-full rounded-md" />
                                                ) : appointments.map(app => (
                                                    <div
                                                        key={app.id}
                                                        onClick={() => handleOpenDetails(app)}
                                                        className={cn(
                                                            "text-[9px] p-1 rounded border shadow-sm truncate font-bold mb-1 cursor-pointer transition-transform hover:scale-105",
                                                            app.status === 'confirmado'
                                                                ? "bg-emerald-500 text-white border-emerald-600"
                                                                : app.status === 'cancelado'
                                                                    ? "bg-red-200 text-red-900 border-red-300 line-through opacity-75"
                                                                    : "bg-amber-400 text-amber-950 border-amber-500"
                                                        )}
                                                    >
                                                        {app.time} - {app.customer}
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            {hours.map(hour => {
                                const appointments = getAppointmentsForDay(currentDate).filter(app => {
                                    const [appHour] = app.time.split(':');
                                    return parseInt(appHour) === hour.getHours();
                                });

                                return (
                                    <div key={hour.toString()} className="flex border-b border-secondary-100 dark:border-secondary-800 hover:bg-secondary-50/30 dark:hover:bg-secondary-800/20 transition-colors"
                                    >
                                        <div className="w-20 py-8 px-4 text-right text-xs font-bold text-secondary-400 dark:text-secondary-500 border-r border-secondary-100 dark:border-secondary-800 bg-secondary-50/10 dark:bg-black/10 shrink-0">
                                            {format(hour, 'HH:mm')}
                                        </div>
                                        <div className="flex-1 p-2 flex flex-col gap-2 min-h-[80px]">
                                            {isLoading ? (
                                                <Skeleton className="h-full w-full rounded-xl" />
                                            ) : appointments.length > 0 ? (
                                                appointments.map(app => (
                                                    <div
                                                        key={app.id}
                                                        onClick={() => handleOpenDetails(app)}
                                                        className={cn(
                                                            "p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]",
                                                            app.status === 'confirmado'
                                                                ? "event-card-confirmed"
                                                                : app.status === 'cancelado'
                                                                    ? "bg-red-50 border-red-200 opacity-60"
                                                                    : "event-card-pending"
                                                        )}
                                                    >
                                                        <div>
                                                            <p className={cn("text-sm font-black", app.status === 'cancelado' && 'line-through')}>{app.customer}</p>
                                                            <p className="text-xs font-bold text-secondary-500 uppercase tracking-widest">{app.service}</p>
                                                        </div>
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-sm font-black text-secondary-400">{app.time}</span>
                                                            <div className={cn(
                                                                app.status === 'confirmado' ? "status-confirmed-badge" :
                                                                    app.status === 'cancelado' ? "bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase" :
                                                                        "status-pending-badge"
                                                            )}>
                                                                {app.status}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div
                                                    onClick={() => handleOpenForm(currentDate.toISOString().split('T')[0], format(hour, 'HH:mm'))}
                                                    className="h-full border-2 border-dashed border-secondary-100 dark:border-secondary-800 rounded-xl flex items-center justify-center bg-secondary-50/50 dark:bg-secondary-900/20 cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 dark:hover:border-primary-700 dark:hover:bg-primary-900/10 transition-colors group"
                                                >
                                                    <span className="text-xs font-bold text-secondary-300 dark:text-secondary-600 group-hover:text-primary-400 uppercase tracking-widest transition-colors">+ Agendar</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                ) : (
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
                                    onClick={() => handleOpenDetails(app)}
                                    className="p-4 px-6 flex items-center justify-between hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "flex flex-col items-center justify-center min-w-[60px] p-2 rounded-lg",
                                            app.status === 'cancelado' ? "bg-red-50 text-red-400" : "bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400"
                                        )}>
                                            <span className="text-xs font-bold uppercase">{format(new Date(app.date), 'MMM', { locale: ptBR })}</span>
                                            <span className="text-xl font-black leading-tight">{format(new Date(app.date), 'dd')}</span>
                                        </div>
                                        <div>
                                            <h4 className={cn("font-bold text-secondary-900 dark:text-white", app.status === 'cancelado' && "line-through opacity-70")}>{app.customer}</h4>
                                            <div className="flex items-center gap-3 text-sm text-secondary-500 dark:text-secondary-400 font-medium">
                                                <span className="flex items-center gap-1"><Clock size={14} /> {app.time}</span>
                                                <span className="flex items-center gap-1 uppercase text-xs font-bold tracking-wider">{app.service}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            app.status === 'confirmado' ? "status-confirmed-badge" :
                                                app.status === 'cancelado' ? "bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase" :
                                                    "status-pending-badge"
                                        )}>
                                            {app.status}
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
                )}
            </Card>

            <Modal
                ref={modalFormRef}
                title="Novo Agendamento"
            >
                <AppointmentForm
                    key={newEventDate?.date ?? 'new'}
                    initialDate={newEventDate?.date}
                    initialTime={newEventDate?.time}
                    onSuccess={() => { }}
                    onCancel={() => modalFormRef.current?.close()}
                    onSubmit={handleCreate}
                />
            </Modal>

            <Modal
                ref={modalDetailsRef}
                title="Detalhes do Agendamento"
            >
                {selectedAppointment && (
                    <AppointmentDetails
                        appointment={selectedAppointment}
                        onClose={() => modalDetailsRef.current?.close()}
                        onStatusChange={async (id, status) => {
                            await updateEvent(id, { status });
                            fetchEvents();
                        }}
                        onReschedule={async (id, date, time) => {
                            await updateEvent(id, { date, time });
                            fetchEvents();
                        }}
                        onCancel={async (id) => {
                            await cancelEvent(id);
                            fetchEvents();
                        }}
                    />
                )}
            </Modal>
        </div>
    );
};
