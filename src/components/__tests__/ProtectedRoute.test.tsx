import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProtectedRoute } from '../ProtectedRoute';
import { useAuthStore } from '../../features/auth/authStore';

vi.mock('../../features/auth/authStore', () => ({
    useAuthStore: vi.fn(),
}));

const MockDashboard = () => <div>Dashboard</div>;

describe('ProtectedRoute', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should redirect to /login when not authenticated', () => {
        vi.mocked(useAuthStore).mockImplementation((selector: (s: { isAuthenticated: boolean }) => unknown) =>
            selector({ isAuthenticated: false })
        );

        render(
            <MemoryRouter initialEntries={['/appointments']}>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route path="appointments" element={<MockDashboard />} />
                    </Route>
                    <Route path="/login" element={<div>Login Page</div>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Login Page')).toBeInTheDocument();
        expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    });

    it('should render Outlet (child route) when authenticated', () => {
        vi.mocked(useAuthStore).mockImplementation((selector: (s: { isAuthenticated: boolean }) => unknown) =>
            selector({ isAuthenticated: true })
        );

        render(
            <MemoryRouter initialEntries={['/appointments']}>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route path="appointments" element={<MockDashboard />} />
                    </Route>
                    <Route path="/login" element={<div>Login Page</div>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
    });
});
