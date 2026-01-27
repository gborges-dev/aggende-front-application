import { useState } from 'react';
import {
    Plus,
    Mail,
    Phone,
    Calendar,
    MoreVertical,
    Filter
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Skeleton } from '../../components/Skeleton';

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    lastVisit: string;
    totalAppointments: number;
    avatarLetter: string;
}

const mockCustomers: Customer[] = [
    { id: '1', name: 'Mariana Silva', email: 'mariana.silva@email.com', phone: '(11) 98765-4321', lastVisit: '20-01-2026', totalAppointments: 12, avatarLetter: 'M' },
    { id: '2', name: 'Ricardo Oliveira', email: 'ricardo.oli@email.com', phone: '(11) 91234-5678', lastVisit: '15-01-2026', totalAppointments: 5, avatarLetter: 'R' },
    { id: '3', name: 'Ana Clara', email: 'ana.clara@email.com', phone: '(11) 99999-8888', lastVisit: '18-01-2026', totalAppointments: 8, avatarLetter: 'A' },
    { id: '4', name: 'Bebé Ferreira', email: 'bebe.f@email.com', phone: '(11) 97777-6666', lastVisit: '10-12-2025', totalAppointments: 3, avatarLetter: 'B' },
];

export const CustomersPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading] = useState(false); // Placeholder for future use

    const filteredCustomers = mockCustomers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Clientes</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie sua base de clientes e histórico.</p>
                </div>

                <Button size="sm" className="gap-2">
                    <Plus size={18} />
                    Novo Cliente
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Buscar por nome ou e-mail..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white dark:bg-secondary-900 shadow-sm"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="md" className="gap-2 text-secondary-600 dark:text-secondary-400 border-secondary-200 dark:border-secondary-800 bg-white dark:bg-secondary-900">
                        <Filter size={18} />
                        Filtros
                    </Button>
                </div>
            </div>

            <Card padding="none">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary-100 dark:border-secondary-800 bg-secondary-50/50 dark:bg-secondary-900/50">
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest">Cliente</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest hidden md:table-cell">Contato</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest hidden lg:table-cell text-center">Agendamentos</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest">Última Visita</th>
                                <th className="px-6 py-4 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary-100 dark:divide-secondary-800">
                            {isLoading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="w-10 h-10 rounded-full" />
                                                <Skeleton className="h-4 w-32" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden md:table-cell">
                                            <div className="space-y-1">
                                                <Skeleton className="h-3 w-40" />
                                                <Skeleton className="h-3 w-32" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden lg:table-cell text-center">
                                            <Skeleton className="h-6 w-8 mx-auto rounded-lg" />
                                        </td>
                                        <td className="px-6 py-4">
                                            <Skeleton className="h-4 w-24" />
                                        </td>
                                        <td className="px-6 py-4">
                                            <Skeleton className="h-8 w-8 rounded-full" />
                                        </td>
                                    </tr>
                                ))
                            ) : filteredCustomers.length > 0 ? (
                                filteredCustomers.map(customer => (
                                    <tr key={customer.id} className="hover:bg-secondary-50/50 dark:hover:bg-secondary-800/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-200 dark:border-primary-800 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold overflow-hidden shadow-sm transition-colors">
                                                    {customer.avatarLetter}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{customer.name}</p>
                                                    <p className="text-xs text-secondary-500 dark:text-secondary-400 font-medium md:hidden">{customer.phone}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden md:table-cell">
                                            <div className="space-y-1">
                                                <p className="text-xs font-medium text-secondary-600 dark:text-secondary-300 flex items-center gap-1.5 transition-colors">
                                                    <Mail size={12} className="text-secondary-400 dark:text-secondary-500" /> {customer.email}
                                                </p>
                                                <p className="text-xs font-medium text-secondary-600 dark:text-secondary-300 flex items-center gap-1.5 transition-colors">
                                                    <Phone size={12} className="text-secondary-400 dark:text-secondary-500" /> {customer.phone}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden lg:table-cell text-center">
                                            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300 text-xs font-bold transition-colors">
                                                {customer.totalAppointments}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-medium text-secondary-600 dark:text-secondary-300 transition-colors">
                                                <Calendar size={14} className="text-secondary-400 dark:text-secondary-500" />
                                                {customer.lastVisit}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="p-1.5 rounded-full hover:bg-secondary-200 text-secondary-400 transition-colors">
                                                <MoreVertical size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-secondary-500 font-medium">
                                        Nenhum cliente encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
