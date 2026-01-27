import { ShieldCheck, UserPlus, Edit2, Trash2, Mail, Shield } from 'lucide-react';
import { Button } from '../../components/Button';
import { cn } from '../../utils/cn';

interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'staff';
    status: 'ativo' | 'inativo';
    lastLogin: string;
}

const mockUsers: AdminUser[] = [
    { id: '1', name: 'Gabriel Silva', email: 'gabriel@barbearia.com', role: 'admin', status: 'ativo', lastLogin: 'Hoje, 10:30' },
    { id: '2', name: 'João Oliveira', email: 'joao.barbeiro@email.com', role: 'staff', status: 'ativo', lastLogin: 'Ontem, 18:45' },
    { id: '3', name: 'Maria Santos', email: 'maria.recepcao@email.com', role: 'staff', status: 'ativo', lastLogin: '24 Jan, 09:20' },
    { id: '4', name: 'Ricardo Lemos', email: 'ricardo.adm@email.com', role: 'admin', status: 'inativo', lastLogin: '15 Dez, 14:00' },
];

export const AdminPanelPage = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-secondary-900 dark:text-white flex items-center gap-2 transition-colors">
                        <ShieldCheck className="text-primary-500" size={24} />
                        Gestão de Usuários
                    </h3>
                </div>

                <Button size="sm" className="gap-2">
                    <UserPlus size={18} />
                    Convidar Usuário
                </Button>
            </div>

            <div className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary-100 dark:border-secondary-800 bg-secondary-50/50 dark:bg-secondary-900/50 transition-colors">
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest">Usuário</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest text-center">Perfil</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest text-center">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-secondary-400 dark:text-secondary-500 uppercase tracking-widest">Último Acesso</th>
                                <th className="px-6 py-4 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary-100 dark:divide-secondary-800 transition-colors">
                            {mockUsers.map(user => (
                                <tr key={user.id} className="hover:bg-secondary-50/50 dark:hover:bg-secondary-800/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-secondary-100 dark:bg-secondary-800 border-2 border-secondary-200 dark:border-secondary-700 flex items-center justify-center text-secondary-600 dark:text-secondary-400 font-bold shadow-sm transition-colors text-sm uppercase">
                                                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{user.name}</p>
                                                <p className="text-xs text-secondary-500 dark:text-secondary-400 font-medium flex items-center gap-1">
                                                    <Mail size={10} /> {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={cn(
                                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                                            user.role === 'admin'
                                                ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
                                                : "bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300"
                                        )}>
                                            <Shield size={10} />
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={cn(
                                            "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-colors",
                                            user.status === 'ativo'
                                                ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                                                : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                                        )}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-xs font-medium text-secondary-600 dark:text-secondary-400 transition-colors">
                                            {user.lastLogin}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1">
                                            <button className="p-1.5 rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-700 text-secondary-400 dark:text-secondary-500 transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="p-1.5 rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-700 text-secondary-400 dark:text-secondary-500 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
