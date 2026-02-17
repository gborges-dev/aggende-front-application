// import { useEffect } from 'react';
// import { Card } from '../../components/Card';
// import { Button } from '../../components/Button';
// import { Skeleton } from '../../components/Skeleton';
// import {
//     Calendar,
//     Clock,
//     TrendingUp,
//     Users,
//     ChevronRight,
//     AlertCircle
// } from 'lucide-react';
// import { cn } from '../../utils/cn';
// import { useNavigate } from 'react-router-dom';
// import { useSchedule } from '../../hooks/useSchedule';
// import { useAuthStore } from '../auth/authStore';
// import { endOfDay, format, startOfDay } from 'date-fns';
// import { ptBR } from 'date-fns/locale';

import { Construction } from 'lucide-react';
import { Card } from '../../components/Card';

export const DashboardHome = () => {
    // const navigate = useNavigate();
    // const { user } = useAuthStore();
    // const { events, isLoading, error, fetchEvents } = useSchedule();

    // useEffect(() => {
    //     const today = new Date();
    //     fetchEvents({
    //         includeCancelled: false,
    //         startDate: startOfDay(today).toISOString().split('T')[0],
    //         endDate: endOfDay(today).toISOString().split('T')[0]
    //     });
    // }, [fetchEvents]);

    // const todayEvents = events.filter(e => {
    //     const today = new Date().toISOString().split('T')[0];
    //     return e.date === today;
    // });

    // const confirmedEvents = events.filter(e => e.status === 'confirmado');

    // const stats = [
    //     { label: 'Agendamentos hoje', value: todayEvents.length.toString(), icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    //     { label: 'Novos clientes', value: '4', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    //     { label: 'Faturamento', value: `R$ ${confirmedEvents.length * 50}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    // ];

    return (
        <div className="h-full flex items-center justify-center p-8">
            <Card padding="lg" className="max-w-md w-full text-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                        <Construction size={40} className="text-primary-600 dark:text-primary-400" />
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                            Dashboard em Desenvolvimento
                        </h2>
                        <p className="text-secondary-600 dark:text-secondary-400 font-medium leading-relaxed">
                            Estamos trabalhando para trazer uma experiência incrível para você!
                            Em breve, você terá acesso a estatísticas detalhadas e insights sobre seu negócio.
                        </p>
                    </div>

                    <div className="mt-2 px-4 py-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800">
                        <p className="text-sm text-primary-700 dark:text-primary-300 font-medium">
                            Enquanto isso, explore as outras funcionalidades do sistema! 🚀
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );

    // return (
    //     <div className="space-y-8">
    //         <div className="flex items-center justify-between">
    //             <div>
    //                 <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">
    //                     {isLoading ? <Skeleton className="h-8 w-48" /> : `Olá, ${user?.name.split(' ')[0]}`}
    //                 </h1>
    //                 <p className="text-secondary-500 dark:text-secondary-400 font-medium">
    //                     {isLoading ? <Skeleton className="h-5 w-64" /> : "Veja como está o seu dia hoje."}
    //                 </p>
    //             </div>
    //             <div className="text-right hidden sm:block">
    //                 {isLoading ? (
    //                     <Skeleton className="h-5 w-40 ml-auto" />
    //                 ) : (
    //                     <p className="text-sm font-bold text-secondary-900 dark:text-white capitalize">
    //                         {format(new Date(), "EEEE, dd 'de' MMMM", { locale: ptBR })}
    //                     </p>
    //                 )}
    //             </div>
    //         </div>

    //         {error && (
    //             <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-400 flex items-center gap-3">
    //                 <AlertCircle size={20} />
    //                 <p className="font-medium">{error} Exibindo dados de cache.</p>
    //             </div>
    //         )}

    //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    //             {isLoading ? (
    //                 Array(3).fill(0).map((_, i) => (
    //                     <Card key={i} padding="md" className="flex items-center gap-4">
    //                         <Skeleton className="w-12 h-12 rounded-xl" />
    //                         <div className="flex-1">
    //                             <Skeleton className="h-4 w-24 mb-2" />
    //                             <Skeleton className="h-8 w-16" />
    //                         </div>
    //                     </Card>
    //                 ))
    //             ) : (
    //                 stats.map((stat) => (
    //                     <Card key={stat.label} padding="md" className="flex items-center gap-4">
    //                         <div className={cn("p-3 rounded-xl", stat.bg, "dark:bg-secondary-800")}>
    //                             <stat.icon className={cn(stat.color, "dark:text-indigo-400")} size={24} />
    //                         </div>
    //                         <div>
    //                             <p className="text-sm font-medium text-secondary-500 dark:text-secondary-400 mb-1">{stat.label}</p>
    //                             <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stat.value}</p>
    //                         </div>
    //                     </Card>
    //                 ))
    //             )}
    //         </div>

    //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    //             <Card padding="none">
    //                 <div className="p-6 border-b border-secondary-100 dark:border-secondary-800 flex items-center justify-between transition-colors">
    //                     <h2 className="font-bold text-secondary-900 dark:text-white flex items-center gap-2">
    //                         <Calendar size={20} className="text-primary-500" />
    //                         Próximos Horários
    //                     </h2>
    //                     <Button
    //                         variant="ghost"
    //                         size="sm"
    //                         onClick={() => {
    //                             const today = new Date().toISOString().split('T')[0];
    //                             navigate('/appointments', { state: { view: 'calendar', calendarMode: 'day', filterDate: today } });
    //                         }}
    //                     >
    //                         Ver todos <ChevronRight size={16} />
    //                     </Button>
    //                 </div>
    //                 <div className="divide-y divide-secondary-100 dark:divide-secondary-800">
    //                     {isLoading ? (
    //                         Array(3).fill(0).map((_, i) => (
    //                             <div key={i} className="p-4 px-6 flex items-center justify-between">
    //                                 <div className="flex items-center gap-4">
    //                                     <Skeleton className="w-10 h-10 rounded-lg" />
    //                                     <div>
    //                                         <Skeleton className="h-4 w-32 mb-2" />
    //                                         <Skeleton className="h-3 w-24" />
    //                                     </div>
    //                                 </div>
    //                                 <Skeleton className="h-5 w-16 rounded-full" />
    //                             </div>
    //                         ))
    //                     ) : events.length > 0 ? (
    //                         events.slice(0, 5).map((item) => (
    //                             <div key={item.id} className="p-4 px-6 flex items-center justify-between hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors">
    //                                 <div className="flex items-center gap-4">
    //                                     <div className="w-10 h-10 rounded-lg bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center text-secondary-600 dark:text-secondary-400 font-bold text-xs">
    //                                         {item.time}
    //                                     </div>
    //                                     <div>
    //                                         <p className="text-sm font-bold text-secondary-900 dark:text-white">{item.customer}</p>
    //                                         <p className="text-xs text-secondary-500 dark:text-secondary-400 font-medium">{item.service}</p>
    //                                     </div>
    //                                 </div>
    //                                 <div className={cn(
    //                                     item.status === 'confirmado' ? "status-confirmed-badge" : "status-pending-badge"
    //                                 )}>
    //                                     {item.status}
    //                                 </div>
    //                             </div>
    //                         ))
    //                     ) : (
    //                         <div className="p-12 text-center text-secondary-500 font-medium">
    //                             Nenhum agendamento para exibir.
    //                         </div>
    //                     )}
    //                 </div>
    //             </Card>

    //             <Card padding="md" className="bg-primary-900 dark:bg-primary-950 text-white relative overflow-hidden dark:border-primary-900/50 h-fit self-start">
    //                 <div className="relative z-10 flex flex-col h-full">
    //                     <h2 className="text-xl font-bold mb-2">Dica do Aggende</h2>
    //                     <p className="text-primary-100 text-sm mb-6 flex-1">
    //                         Você tem 3 horários vagos amanhã no período da manhã.
    //                         Gostaria que nossa IA enviasse uma oferta para seus clientes frequentes?
    //                     </p>
    //                     <Button
    //                         variant="secondary"
    //                         className="w-fit bg-white dark:bg-secondary-100 text-primary-900 dark:text-primary-900 hover:bg-primary-50 dark:hover:bg-white transition-colors"
    //                     >
    //                         Otimizar minha agenda
    //                     </Button>
    //                 </div>
    //                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full -mr-16 -mt-16 blur-3xl opacity-30" />
    //             </Card>
    //         </div>
    //     </div>
    // );
};
