import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './features/auth/LoginPage';
// import { DashboardHome } from './features/dashboard/DashboardHome';
import { AppointmentsPage } from './features/appointments/AppointmentsPage';
import { CustomersPage } from './features/customers/CustomersPage';
import { ServicesPage } from './features/task/ServicesPage';
import { ProvidersPage } from './features/provider/ProvidersPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { AppLayout } from './layouts/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuthStore } from './features/auth/authStore';
import { ForbiddenPage } from './pages/error/ForbiddenPage';
import { ToastProvider } from './components/Toast';
import { NotificationProvider } from './context/NotificationContext';

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <ToastProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/appointments" replace /> : <LoginPage />}
            />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout><ProtectedRoute /></AppLayout>}>
                {/* <Route path="/dashboard" element={<DashboardHome />} /> */}
                <Route path="/appointments" element={<AppointmentsPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/providers" element={<ProvidersPage />} />
                <Route path="/customers" element={<CustomersPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/forbidden" element={<ForbiddenPage />} />
              </Route>
            </Route>

            {/* Redirects */}
            <Route
              path="/"
              element={<Navigate to="/appointments" replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </NotificationProvider>
    </ToastProvider>
  );
}

export default App;
