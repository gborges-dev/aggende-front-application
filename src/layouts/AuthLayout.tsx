import { type ReactNode } from 'react';
import { Calendar } from 'lucide-react';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left side - content */}
            <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12 bg-white">
                <div className="max-w-[400px] w-full mx-auto">
                    <div className="flex items-center gap-2 mb-12">
                        <div className="bg-primary-500 p-2 rounded-lg">
                            <Calendar className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-secondary-900 font-sans">
                            Aggende
                        </span>
                    </div>

                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-secondary-900 tracking-tight mb-2">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-secondary-500 font-medium">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {children}
                </div>
            </div>

            {/* Right side - decorative */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-primary-600 p-12 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                <div className="relative z-10 max-w-md text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Gestão inteligente para o seu negócio de beleza.
                    </h2>
                    <p className="text-primary-100 text-lg">
                        Agende horários, organize sua agenda e fidelize seus clientes com a plataforma mais moderna do mercado.
                    </p>
                </div>

                {/* Abstract decorative elements */}
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary-400 rounded-full blur-3xl opacity-20" />
                <div className="absolute top-24 -left-24 w-48 h-48 bg-primary-400 rounded-full blur-3xl opacity-20" />
            </div>
        </div>
    );
};
