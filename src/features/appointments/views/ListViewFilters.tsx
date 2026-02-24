
import { startOfWeek, endOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Card } from '../../../components/Card';
import { Button } from '../../../components/Button';
import { Input } from '../../../components/Input';
import { CustomerAutocomplete } from '../../../components/CustomerAutocomplete';
import type { Customer } from '../../../types/customer.types';

interface ListViewFiltersProps {
    filterStart: string;
    setFilterStart: (val: string) => void;
    filterEnd: string;
    setFilterEnd: (val: string) => void;
    selectedCustomer: Customer | null;
    setSelectedCustomer: (cust: Customer | null) => void;
}

export const ListViewFilters = ({
    filterStart,
    setFilterStart,
    filterEnd,
    setFilterEnd,
    selectedCustomer,
    setSelectedCustomer
}: ListViewFiltersProps) => {
    return (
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
    );
};
