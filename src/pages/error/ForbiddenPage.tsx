import { Button } from '../../components/Button';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ForbiddenPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <div className="w-full max-w-md text-center space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Acesso Negado</h1>
                    <p className="text-muted-foreground">
                        Você não tem permissão para acessar esta página. Por favor, verifique suas credenciais ou entre em contato com o administrador.
                    </p>
                </div>
                <Button
                    onClick={() => navigate(-1)}
                    className="w-full sm:w-auto"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para a página anterior
                </Button>
            </div>
        </div>
    );
};

export default ForbiddenPage;
