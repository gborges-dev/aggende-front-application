import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../Button';

describe('Button', () => {
    it('should render children', () => {
        render(<Button>Clique aqui</Button>);
        expect(screen.getByRole('button', { name: /clique aqui/i })).toBeInTheDocument();
    });

    it('should apply variant classes by default (primary)', () => {
        render(<Button>Ok</Button>);
        const btn = screen.getByRole('button');
        expect(btn).toHaveClass('bg-primary-500');
    });

    it('should apply size md by default', () => {
        render(<Button>Ok</Button>);
        const btn = screen.getByRole('button');
        expect(btn).toHaveClass('px-4', 'py-2');
    });

    it('should render with variant outline', () => {
        render(<Button variant="outline">Cancelar</Button>);
        const btn = screen.getByRole('button');
        expect(btn).toHaveClass('border-primary-500');
    });

    it('should render with size sm', () => {
        render(<Button size="sm">Pequeno</Button>);
        const btn = screen.getByRole('button');
        expect(btn).toHaveClass('px-3', 'py-1.5', 'text-sm');
    });

    it('should be disabled when disabled prop is true', () => {
        render(<Button disabled>Desabilitado</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should be disabled when isLoading is true', () => {
        render(<Button isLoading>Salvar</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should show loading spinner when isLoading', () => {
        render(<Button isLoading>Salvar</Button>);
        const btn = screen.getByRole('button');
        const spinner = btn.querySelector('.animate-spin');
        expect(spinner).toBeInTheDocument();
    });

    it('should call onClick when clicked', async () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Ok</Button>);
        await userEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should not call onClick when disabled', async () => {
        const handleClick = vi.fn();
        render(<Button disabled onClick={handleClick}>Ok</Button>);
        await userEvent.click(screen.getByRole('button'));
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('should merge custom className', () => {
        render(<Button className="custom-class">Ok</Button>);
        expect(screen.getByRole('button')).toHaveClass('custom-class');
    });

    it('should forward ref', () => {
        const ref = { current: null as HTMLButtonElement | null };
        render(<Button ref={ref}>Ok</Button>);
        expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });
});
