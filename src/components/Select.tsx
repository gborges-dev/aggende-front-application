import { type SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utils/cn';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    options: { label: string; value: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, helperText, options, ...props }, ref) => {
        return (
            <div className="flex w-full flex-col gap-1.5">
                {label && (
                    <label
                        htmlFor={props.id}
                        className="text-sm font-medium text-secondary-700 dark:text-secondary-300"
                    >
                        {label}
                    </label>
                )}
                <select
                    ref={ref}
                    className={cn(
                        'flex h-10 w-full rounded-lg border border-secondary-200 dark:border-secondary-800 bg-white dark:bg-secondary-950 px-3 py-2 text-sm ring-offset-white dark:ring-offset-secondary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:text-white transition-colors',
                        error && 'border-red-500 focus-visible:ring-red-400',
                        className
                    )}
                    {...props}
                >
                    <option value="" disabled>Selecione uma opção</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                {error && (
                    <p className="text-xs font-medium text-red-500">{error}</p>
                )}
                {!error && helperText && (
                    <p className="text-xs text-secondary-500">{helperText}</p>
                )}
            </div>
        );
    }
);

Select.displayName = 'Select';
