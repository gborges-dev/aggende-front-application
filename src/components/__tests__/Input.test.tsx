import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Input } from '../Input';

describe('Input', () => {
    it('should render input without label when label is not provided', () => {
        render(<Input placeholder="Digite..." />);
        expect(screen.getByPlaceholderText('Digite...')).toBeInTheDocument();
        expect(screen.queryByText('Label')).not.toBeInTheDocument();
    });

    it('should render label when provided', () => {
        render(<Input label="E-mail" id="email" />);
        expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
    });

    it('should associate label with input via id', () => {
        render(<Input label="Nome" id="name" />);
        const input = screen.getByLabelText(/nome/i);
        expect(input).toHaveAttribute('id', 'name');
    });

    it('should show error message when error prop is set', () => {
        render(<Input error="Campo obrigatório" />);
        expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
    });

    it('should show helper text when helperText is set and no error', () => {
        render(<Input helperText="Mínimo 6 caracteres" />);
        expect(screen.getByText('Mínimo 6 caracteres')).toBeInTheDocument();
    });

    it('should not show helper text when error is set', () => {
        render(<Input error="Erro" helperText="Ajuda" />);
        expect(screen.getByText('Erro')).toBeInTheDocument();
        expect(screen.queryByText('Ajuda')).not.toBeInTheDocument();
    });

    it('should apply error border class when error is set', () => {
        const { container } = render(<Input error="Erro" />);
        const input = container.querySelector('input');
        expect(input).toHaveClass('border-red-500');
    });

    it('should accept and display user input', async () => {
        render(<Input label="Campo" id="field" />);
        const input = screen.getByLabelText(/campo/i);
        await userEvent.type(input, 'teste');
        expect(input).toHaveValue('teste');
    });

    it('should forward ref', () => {
        const ref = { current: null as HTMLInputElement | null };
        render(<Input ref={ref} aria-label="Campo" />);
        expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });
});
