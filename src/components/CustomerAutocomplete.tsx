import { useState, useRef, useEffect } from 'react';
import { Search, User, X, Loader2 } from 'lucide-react';
import { useCustomer } from '../hooks/useCustomer';
import type { Customer } from '../types/customer.types';
import { cn } from '../utils/cn';

interface CustomerAutocompleteProps {
    onSelect: (customer: Customer | null) => void;
    placeholder?: string;
    className?: string;
    value?: Customer | null;
    error?: string;
}

export const CustomerAutocomplete = ({
    onSelect,
    placeholder = "Buscar cliente...",
    className,
    value = null,
    error
}: CustomerAutocompleteProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState(value?.name || '');
    // ... existing code ...

    // I need to re-implement the component body because replace_file_content replaces the whole block if I target it all.
    // Or I can just replace the props interface and the render part.
    // Let's replace the whole file content to be safe and clean.

    // Waiting, I can't replace the whole file content efficiently if I don't copy the logic.
    // I already read the file in step 97.

    const { customers, isLoading, searchCustomers } = useCustomer();
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (value) {
            setQuery(value.name);
        } else if (!isOpen) {
            setQuery('');
        }
    }, [value, isOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setQuery(val);
        setIsOpen(true);
        if (val.length >= 2) {
            searchCustomers(val); // This assumes searchCustomers is available from useCustomer hook
        }
    };

    const handleSelect = (customer: Customer) => {
        // setQuery(customer.name); // Actually, we might want to keep the name
        // Checking existing code:
        setQuery(customer.name);
        setIsOpen(false);
        onSelect(customer);
    };

    const handleClear = () => {
        setQuery('');
        onSelect(null);
        setIsOpen(false);
    };

    return (
        <div className={cn("relative w-full", className)} ref={dropdownRef}>
            <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 group-focus-within:text-primary-500 transition-colors">
                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => setIsOpen(true)}
                    placeholder={placeholder}
                    className={cn(
                        "w-full bg-white border border-secondary-200 rounded-xl py-2.5 pl-10 pr-10 text-sm font-medium placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all shadow-sm",
                        error && "border-red-500 focus:border-red-500 focus:ring-red-200"
                    )}
                />
                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 hover:text-secondary-600 p-1 rounded-full hover:bg-secondary-100 transition-all"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {error && (
                <p className="mt-1 text-xs font-medium text-red-500">{error}</p>
            )}

            {isOpen && query.length >= 2 && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-secondary-100 rounded-2xl shadow-xl shadow-secondary-200/50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-60 overflow-y-auto p-2">
                        {customers.length > 0 ? (
                            customers.map((customer) => (
                                <button
                                    key={customer.id}
                                    onClick={() => handleSelect(customer)}
                                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors text-left group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-bold group-hover:bg-primary-100 group-hover:text-primary-700 transition-colors">
                                        {customer.avatarLetter || <User size={20} />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-secondary-900 group-hover:text-primary-700">{customer.name}</p>
                                        <p className="text-xs text-secondary-500 font-medium">{customer.email}</p>
                                    </div>
                                </button>
                            ))
                        ) : !isLoading ? (
                            <div className="p-4 text-center">
                                <p className="text-sm text-secondary-500 font-medium">Nenhum cliente encontrado.</p>
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    );
};
