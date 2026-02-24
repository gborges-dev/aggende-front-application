import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ToastProvider, useToast } from '../Toast';

const Consumer = () => {
    const { addToast } = useToast();
    return (
        <button type="button" onClick={() => addToast({ type: 'success', title: 'Sucesso!', message: 'Operação concluída' })}>
            Mostrar toast
        </button>
    );
};

describe('Toast', () => {
    it('should throw when useToast is used outside provider', () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        expect(() => render(<Consumer />)).toThrow('useToast must be used inside a ToastProvider');
        consoleSpy.mockRestore();
    });

    it('should add and display toast when addToast is called', async () => {
        render(
            <ToastProvider>
                <Consumer />
            </ToastProvider>
        );

        expect(screen.queryByText('Sucesso!')).not.toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: /mostrar toast/i }));

        expect(screen.getByText('Sucesso!')).toBeInTheDocument();
        expect(screen.getByText('Operação concluída')).toBeInTheDocument();
    });

    it('should render toast with close button', async () => {
        render(
            <ToastProvider>
                <Consumer />
            </ToastProvider>
        );
        await userEvent.click(screen.getByRole('button', { name: /mostrar toast/i }));
        expect(screen.getByText('Sucesso!')).toBeInTheDocument();
        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBeGreaterThanOrEqual(2);
    });
});
