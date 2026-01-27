import { QrCode, Smartphone, RefreshCw, CheckCircle2, EllipsisVertical } from 'lucide-react';
import { Button } from '../../components/Button';
import { useState, useEffect } from 'react';

export const DeviceConnectionSettings = () => {
    const [status, setStatus] = useState<'waiting' | 'scanning' | 'connected'>('waiting');

    // Simulate connection flow
    useEffect(() => {
        if (status === 'scanning') {
            const timer = setTimeout(() => setStatus('connected'), 3000);
            return () => clearTimeout(timer);
        }
    }, [status]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-center lg:items-start text-center md:text-left">
                <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-black text-secondary-900 dark:text-white uppercase flex items-center gap-3">
                        <QrCode size={32} className="text-primary-500" />
                        Conectar WhatsApp via QR Code
                    </h3>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium leading-relaxed">
                        Conecte seu dispositivo móvel para automatizar o atendimento e a agenda de seus clientes.
                    </p>

                    <div className="space-y-4 pt-4">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-100 dark:border-secondary-800 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold shrink-0 transition-colors">1</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-300 font-medium pt-1">Abra o aplicativo <b className="dark:text-white">WhatsApp</b> no seu celular.</p>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-100 dark:border-secondary-800 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold shrink-0 transition-colors">2</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-300 font-medium pt-1">Clique no ícone <EllipsisVertical size={16} /> <b className="dark:text-white">&gt; Dispositivos conectados &gt; + Conectar dispositivo.</b></p>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-100 dark:border-secondary-800 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold shrink-0 transition-colors">3</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-300 font-medium pt-1">Aponte a câmera do seu celular para este código.</p>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-72 flex flex-col items-center gap-4">
                    <div className="relative p-6 bg-white dark:bg-secondary-950 rounded-3xl shadow-xl shadow-primary-500/5 border border-secondary-100 dark:border-secondary-800 group overflow-hidden transition-colors">
                        {/* Mock QR Code Image - Note: Using the one I generated earlier if I can find the path or I'll just use a placeholder styling */}
                        <div className="w-56 h-56 bg-secondary-50 dark:bg-secondary-900 rounded-2xl flex items-center justify-center border-2 border-dashed border-secondary-200 dark:border-secondary-800 relative group-hover:border-primary-400 transition-colors">
                            {status === 'connected' ? (
                                <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in duration-500">
                                    <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center transition-colors">
                                        <CheckCircle2 size={48} />
                                    </div>
                                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest transition-colors">Conectado</span>
                                </div>
                            ) : (
                                <>
                                    <img
                                        src="/src/assets/qr-placeholder.png"
                                        alt="QR Code"
                                        className={status === 'scanning' ? 'opacity-20 blur-sm grayscale grayscale-100' : 'opacity-100 transition-all duration-300 group-hover:scale-105'}
                                        onError={(e) => {
                                            // Fallback if image doesn't exist
                                            e.currentTarget.style.display = 'none';
                                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                        }}
                                    />
                                    <div className="hidden flex flex-col items-center text-secondary-300">
                                        <QrCode size={80} />
                                        <span className="text-xs uppercase font-bold tracking-widest mt-2">MOCK QR CODE</span>
                                    </div>
                                </>
                            )}

                            {status === 'scanning' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <RefreshCw className="text-primary-500 animate-spin" size={40} />
                                </div>
                            )}
                        </div>

                        {/* Status badge */}
                        <div className="mt-4 flex items-center justify-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-secondary-400 dark:text-secondary-500">
                                {status === 'connected' ? 'Dispositivo vinculado' : 'Aguardando leitura'}
                            </span>
                        </div>
                    </div>

                    {status === 'waiting' && <Button variant="outline" size="sm" className="w-full gap-2" onClick={() => setStatus('scanning')}>Atualizar código</Button>}
                    {status === 'connected' && <Button variant="ghost" size="sm" className="w-full text-red-500 hover:bg-red-50" onClick={() => setStatus('waiting')}>Desconectar dispositivo</Button>}
                </div>
            </div>
        </div>
    );
};
