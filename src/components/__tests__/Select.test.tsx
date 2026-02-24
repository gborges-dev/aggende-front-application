import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Select } from '../Select';

const options = [
    { label: 'Opção A', value: 'a' },
    { label: 'Opção B', value: 'b' },
];

describe('Select', () => {
    it('should render select with options', () => {
        render(<Select options={options} aria-label="Selecione" />);
        expect(screen.getByRole('combobox')).toBeInTheDocument();
        expect(screen.getByRole('option', { name: 'Opção A' })).toBeInTheDocument();
        expect(screen.getByRole('option', { name: 'Opção B' })).toBeInTheDocument();
    });

    it('should render placeholder option', () => {
        render(<Select options={options} />);
        expect(screen.getByRole('option', { name: 'Selecione uma opção' })).toBeInTheDocument();
    });

    it('should render label when provided', () => {
        render(<Select options={options} label="Status" id="status" />);
        expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    });

    it('should show error message when error prop is set', () => {
        render(<Select options={options} error="Campo obrigatório" />);
        expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
    });

    it('should show helper text when no error', () => {
        render(<Select options={options} helperText="Escolha um item" />);
        expect(screen.getByText('Escolha um item')).toBeInTheDocument();
    });

    it('should allow selecting an option', async () => {
        render(<Select options={options} aria-label="Selecione" />);
        const select = screen.getByRole('combobox');
        await userEvent.selectOptions(select, 'b');
        expect(select).toHaveValue('b');
    });

    it('should forward ref', () => {
        const ref = { current: null as HTMLSelectElement | null };
        render(<Select options={options} ref={ref} aria-label="Selecione" />);
        expect(ref.current).toBeInstanceOf(HTMLSelectElement);
    });
});
