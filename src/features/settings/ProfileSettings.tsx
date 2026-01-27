import { Save, Plus } from 'lucide-react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

export const ProfileSettings = () => {
    return (
        <>
            <div className="flex items-center gap-6 pb-6 border-b border-secondary-100">
                <div className="relative group">
                    <div className="w-20 h-20 rounded-full bg-primary-100 border-4 border-white shadow-md flex items-center justify-center text-primary-600 font-bold text-2xl overflow-hidden cursor-pointer">
                        V
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Plus size={20} className="text-white" />
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-secondary-900">Foto de perfil</h3>
                    <p className="text-sm text-secondary-500 font-medium mb-2">Recomendamos uma imagem de pelo menos 200x200.</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="text-xs h-8">Trocar foto</Button>
                        <Button variant="ghost" size="sm" className="text-xs h-8 text-red-500 hover:bg-red-50">Remover</Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Nome completo" defaultValue="Vitor Silva" />
                <Input label="E-mail" defaultValue="vitor@aggende.com.br" disabled helperText="O e-mail não pode ser alterado." />
                <Input label="CPF" placeholder="000.000.000-00" />
                <Input label="Celular" defaultValue="(11) 98765-4321" />
            </div>

            <div className="pt-6 border-t border-secondary-100 flex justify-end">
                <Button className="gap-2">
                    <Save size={18} />
                    Salvar alterações
                </Button>
            </div>
        </>
    );
};
