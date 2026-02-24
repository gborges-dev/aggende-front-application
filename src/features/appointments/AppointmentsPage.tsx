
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
    AlertCircle
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { cn } from '../../utils/cn';
import { useSchedule } from '../../hooks/useSchedule';
import { Modal, type DialogBaseRef } from '../../components/Modal';
import { AppointmentForm } from './AppointmentForm';
import { AppointmentDetails } from './AppointmentDetails';
import type { Customer } from '../../types/customer.types';
import type { Event, CreateEventDTO } from '../../types/schedule.types';
import { useAppointmentNotifications } from '../../hooks/useAppointmentNotifications';

import { MonthView } from './views/MonthView';
import { WeekView } from './views/WeekView';
import { DayView } from './views/DayView';
import { ListView } from './views/ListView';
import { ListViewFilters } from './views/ListViewFilters';

export const AppointmentsPage = () => {
    const location = useLocation();
    const [view, setView] = useState<'calendar' | 'list'>('calendar');
    const [calendarMode, setCalendarMode] = useState<'month' | 'week' | 'day'>('month');
    const [currentDate, setCurrentDate] = useState(new Date());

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
        const dateStr = format(day, 'yyyy-MM-dd');
        return events.filter(app => {
            if (!app?.date) return false;
            const appDateStr = app.date.includes('T') ? app.date.split('T')[0] : app.date;
            return appDateStr === dateStr;
        });
    };

    const handleCreate = async (data: CreateEventDTO) => {
        await createEvent(data);
        modalFormRef.current?.close();
        fetchEvents();
    };

    const handleOpenForm = (date?: string, time?: string) => {
        setNewEventDate(date ? { date, time } : undefined);
        modalFormRef.current?.open();
    };

    const handleOpenDetails = (appointment: Event) => {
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
        start: setHours(setMinutes(new Date(), 0), 0),
        end: setHours(setMinutes(new Date(), 0), 23),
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
                <ListViewFilters
                    filterStart={filterStart}
                    setFilterStart={setFilterStart}
                    filterEnd={filterEnd}
                    setFilterEnd={setFilterEnd}
                    selectedCustomer={selectedCustomer}
                    setSelectedCustomer={setSelectedCustomer}
                />
            )}
            <Card padding="none" className="overflow-visible relative min-h-[400px]">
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

                <div className="overflow-y-auto max-h-[750px] scrollbar-hide">
                    {view === 'calendar' ? (
                        calendarMode === 'month' ? (
                            <MonthView
                                calendarDays={calendarDays}
                                monthStart={monthStart}
                                isLoading={isLoading}
                                getAppointmentsForDay={getAppointmentsForDay}
                                onOpenForm={handleOpenForm}
                                onOpenDetails={handleOpenDetails}
                            />
                        ) : calendarMode === 'week' ? (
                            <WeekView
                                weekDays={weekDays}
                                hours={hours}
                                isLoading={isLoading}
                                getAppointmentsForDay={getAppointmentsForDay}
                                onOpenForm={handleOpenForm}
                                onOpenDetails={handleOpenDetails}
                            />
                        ) : (
                            <DayView
                                currentDate={currentDate}
                                hours={hours}
                                isLoading={isLoading}
                                getAppointmentsForDay={getAppointmentsForDay}
                                onOpenForm={handleOpenForm}
                                onOpenDetails={handleOpenDetails}
                            />
                        )
                    ) : (
                        <ListView
                            events={events}
                            isLoading={isLoading}
                            onOpenDetails={handleOpenDetails}
                        />
                    )}
                </div>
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
                            await updateEvent(id, { scheduledAt: `${date}T${time}:00` });
                            fetchEvents();
                        }}
                        onCancel={async (id) => {
                            await cancelEvent(id);
                            fetchEvents();
                        }}
                    />
                )}
            </Modal>
        </div >
    );
};
