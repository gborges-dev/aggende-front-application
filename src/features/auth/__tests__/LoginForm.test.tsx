import type { ReactElement } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { LoginForm } from '../LoginForm';
import { useAuth } from '../../../hooks/useAuth';

// Mock useAuth
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: vi.fn(),
}));

const renderWithRouter = (ui: ReactElement) =>
    render(<MemoryRouter>{ui}</MemoryRouter>);

describe('LoginForm', () => {
    it('should render login form correctly', () => {
        (useAuth as any).mockReturnValue({
            login: vi.fn(),
            isLoading: false,
            error: null,
        });

        renderWithRouter(<LoginForm />);

        expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
    });

    it('should validate form inputs', async () => {
        (useAuth as any).mockReturnValue({
            login: vi.fn(),
            isLoading: false,
            error: null,
        });

        renderWithRouter(<LoginForm />);

        const submitButton = screen.getByRole('button', { name: /entrar/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(/e-mail inválido/i)).toBeInTheDocument();
            expect(screen.getByText(/a senha deve ter pelo menos 6 caracteres/i)).toBeInTheDocument();
        });
    });

    it('should call login on valid submission', async () => {
        const mockLogin = vi.fn();
        (useAuth as any).mockReturnValue({
            login: mockLogin,
            isLoading: false,
            error: null,
        });

        renderWithRouter(<LoginForm />);

        fireEvent.change(screen.getByLabelText(/e-mail/i), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText(/senha/i), { target: { value: 'password123' } });

        fireEvent.click(screen.getByRole('button', { name: /entrar/i }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123',
            });
        });
    });
});
