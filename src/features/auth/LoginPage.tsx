import { AuthLayout } from '../../layouts/AuthLayout';
import { LoginForm } from './LoginForm';

export const LoginPage = () => {
    return (
        <AuthLayout
            title="Bem-vindo"
            subtitle="Acesse sua conta para gerenciar seus agendamentos."
        >
            <LoginForm />
        </AuthLayout>
    );
};
