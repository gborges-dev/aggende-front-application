import { type ReactNode, useEffect } from 'react';
import AggendeLogo from '../../src/assets/logos/Logo-v1-Colorida-RGB.svg';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
    useEffect(() => {
        // Force light mode on auth screens
        document.documentElement.classList.remove('dark');
    }, []);

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left side - content */}
            <div className="flex flex-col justify-flex-start align-start px-8 sm:px-12 lg:px-24 py-12 bg-white">
                <div className="max-w-[400px] w-full mx-auto">
                    <img src={AggendeLogo} alt="Aggende-Logo" className="w-86" />

                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-secondary-700 tracking-tight mb-2">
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


            <div className="hidden lg:flex flex-col justify-center items-center bg-primary-600 p-12 text-white relative">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-primary-600" />
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary-400 rounded-full blur-3xl opacity-20" />
                    <div className="absolute top-24 -left-24 w-48 h-48 bg-primary-400 rounded-full blur-3xl opacity-20" />
                </div>

                {/* Speech bubble triangle */}
                <div
                    className="absolute top-1/2 -left-6 w-24 h-24 bg-primary-600 rotate-45 -translate-y-1/2 z-20 hidden lg:block"
                    style={{ borderRadius: '4px 0 0 0' }}
                />

                <div className="relative z-10 max-w-md text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Gestão inteligente para o seu negócio.
                    </h2>
                    <p className="text-primary-100 text-lg">
                        Agende horários, organize sua agenda e fidelize seus clientes com a plataforma mais moderna do mercado.
                    </p>
                </div>
            </div>
        </div>
    );
};
