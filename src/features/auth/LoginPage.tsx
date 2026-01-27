import { AuthLayout } from '../../layouts/AuthLayout';
import { LoginForm } from './LoginForm';

export const LoginPage = () => {
    return (
        <AuthLayout
            title="Bem-vindo de volta"
            subtitle="Acesse sua conta para gerenciar seus agendamentos."
        >
            <LoginForm />

            <p className="mt-8 text-center text-sm text-secondary-600">
                Não tem uma conta?{' '}
                <a href="#" className="font-semibold text-primary-600 hover:text-primary-700">
                    Cadastre seu estabelecimento
                </a>
            </p>
        </AuthLayout>
    );
};
