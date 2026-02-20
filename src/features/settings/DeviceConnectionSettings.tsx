import {
    QrCode,
    RefreshCw,
    CheckCircle2,
    EllipsisVertical,
    WifiOff,
    AlertTriangle,
    Smartphone,
    PlugZap,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';
import { cn } from '../../utils/cn';

// ─── Status pill ─────────────────────────────────────────────────────────────
const STATUS_LABEL: Record<string, string> = {
    DISCONNECTED: 'Desconectado',
    CONNECTING: 'Aguardando leitura…',
    CONNECTED: 'Dispositivo vinculado',
    ERROR: 'Erro de conexão',
};

const STATUS_DOT: Record<string, string> = {
    DISCONNECTED: 'bg-secondary-400',
    CONNECTING: 'bg-amber-500 animate-pulse',
    CONNECTED: 'bg-emerald-500',
    ERROR: 'bg-red-500 animate-pulse',
};

// ─── QR Code display ─────────────────────────────────────────────────────────
const QrDisplay = ({
    qrCode,
    isConnecting,
    isConnected,
}: {
    qrCode: string | null;
    isConnecting: boolean;
    isConnected: boolean;
}) => {
    if (isConnected) {
        return (
            <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={52} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                    Conectado
                </span>
            </div>
        );
    }

    if (isConnecting && !qrCode) {
        // Waiting for QR from server
        return (
            <div className="flex flex-col items-center gap-3 text-secondary-400">
                <RefreshCw size={44} className="animate-spin text-primary-500" />
                <span className="text-xs font-bold uppercase tracking-widest">Gerando QR…</span>
            </div>
        );
    }

    if (qrCode) {
        // The backend can return the QR string as a data-URI (image) or
        // as a raw matrix string. Most WhatsApp libraries send it as
        // "data:image/png;base64,..." — we render it as an <img>.
        // If it starts with "data:", treat as image src; otherwise show text.
        const isDataUri = qrCode.startsWith('data:');
        return (
            <div className="relative group">
                {isDataUri ? (
                    <img
                        src={qrCode}
                        alt="QR Code WhatsApp"
                        className="w-48 h-48 object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    // Fallback: render as text (rare, some libs return the raw string)
                    <pre className="w-48 h-48 text-[6px] leading-none font-mono select-none overflow-hidden">
                        {qrCode}
                    </pre>
                )}
                {/* Animated scanner line */}
                <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                    <div className="h-0.5 bg-primary-400/60 w-full animate-scanner" />
                </div>
            </div>
        );
    }

    // Idle / not yet started
    return (
        <div className="flex flex-col items-center gap-3 text-secondary-300 dark:text-secondary-600">
            <QrCode size={72} strokeWidth={1} />
            <span className="text-xs font-bold uppercase tracking-widest">QR Code</span>
        </div>
    );
};

// ─── Main Component ──────────────────────────────────────────────────────────
export const DeviceConnectionSettings = () => {
    const { status, qrCode, isLoading, error, connect, disconnect, refreshQrCode } = useWhatsApp();

    const isConnected = status === 'CONNECTED';
    const isConnecting = status === 'CONNECTING';
    const isError = status === 'ERROR';

    // Auto-start connection when component mounts only if already connecting
    // (user must press button explicitly for first time)

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Smartphone size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-black text-secondary-900 dark:text-white">
                        Conectar WhatsApp via QR Code
                    </h3>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400 font-medium mt-1">
                        Vincule seu celular para automatizar mensagens, confirmações e lembretes de agendamento.
                    </p>
                </div>
            </div>

            {/* Error banner */}
            {(error || isError) && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400">
                    <AlertTriangle size={18} className="shrink-0" />
                    <p className="text-sm font-medium">{error ?? 'Erro ao conectar à sessão WhatsApp.'}</p>
                </div>
            )}

            <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
                {/* Steps */}
                <div className="flex-1 space-y-3">
                    {[
                        {
                            n: 1,
                            text: <>Abra o aplicativo <b className="text-secondary-900 dark:text-white">WhatsApp</b> no seu celular.</>,
                            done: isConnecting || isConnected,
                        },
                        {
                            n: 2,
                            text: <>Toque em <EllipsisVertical size={14} className="inline" /> <span className="font-bold text-secondary-900 dark:text-white">&gt; Dispositivos conectados &gt; + Conectar dispositivo</span>.</>,
                            done: isConnecting || isConnected,
                        },
                        {
                            n: 3,
                            text: <>Aponte a câmera para o <b className="text-secondary-900 dark:text-white">QR Code</b> exibido ao lado.</>,
                            done: isConnected,
                        },
                    ].map(({ n, text, done }) => (
                        <div
                            key={n}
                            className={cn(
                                'flex items-start gap-4 p-4 rounded-xl border transition-colors',
                                done
                                    ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                                    : 'bg-secondary-50 dark:bg-secondary-900/50 border-secondary-100 dark:border-secondary-800'
                            )}
                        >
                            <div className={cn(
                                'w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 transition-colors',
                                done
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                            )}>
                                {done ? <CheckCircle2 size={16} /> : n}
                            </div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-300 font-medium leading-relaxed flex items-center flex-wrap gap-1">
                                {text}
                            </p>
                        </div>
                    ))}

                    {/* Action buttons */}
                    <div className="flex gap-3 pt-2">
                        {!isConnected ? (
                            <Button
                                className="gap-2"
                                onClick={connect}
                                isLoading={isLoading}
                                disabled={isLoading || isConnecting}
                            >
                                <PlugZap size={16} />
                                {isConnecting ? 'Aguardando…' : 'Gerar QR Code'}
                            </Button>
                        ) : (
                            <Button
                                variant="ghost"
                                className="gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                                onClick={disconnect}
                                isLoading={isLoading}
                            >
                                <WifiOff size={16} />
                                Desconectar dispositivo
                            </Button>
                        )}

                        {isConnecting && qrCode && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={refreshQrCode}
                                disabled={isLoading}
                            >
                                <RefreshCw size={14} />
                                Atualizar QR
                            </Button>
                        )}
                    </div>
                </div>

                {/* QR Code Panel */}
                <div className="w-full lg:w-72 flex flex-col items-center gap-4 shrink-0">
                    <div className={cn(
                        'relative p-6 rounded-3xl border shadow-xl transition-all duration-500 overflow-hidden',
                        isConnected
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 shadow-emerald-500/10'
                            : 'bg-white dark:bg-secondary-950 border-secondary-100 dark:border-secondary-800 shadow-primary-500/5'
                    )}>
                        {/* Decorative corners */}
                        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-primary-400/40 rounded-tl-lg pointer-events-none" />
                        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-primary-400/40 rounded-tr-lg pointer-events-none" />
                        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-primary-400/40 rounded-bl-lg pointer-events-none" />
                        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-primary-400/40 rounded-br-lg pointer-events-none" />

                        <div className={cn(
                            'w-56 h-56 rounded-2xl flex items-center justify-center relative overflow-hidden transition-colors',
                            isConnected
                                ? 'bg-emerald-50 dark:bg-emerald-900/10'
                                : qrCode
                                    ? 'bg-white dark:bg-white'
                                    : 'bg-secondary-50 dark:bg-secondary-900 border-2 border-dashed border-secondary-200 dark:border-secondary-800'
                        )}>
                            <QrDisplay
                                qrCode={qrCode}
                                isConnecting={isConnecting}
                                isConnected={isConnected}
                            />
                        </div>

                        {/* Status dot + label */}
                        <div className="mt-4 flex items-center justify-center gap-2">
                            <div className={cn('w-2 h-2 rounded-full', STATUS_DOT[status])} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-secondary-400 dark:text-secondary-500">
                                {STATUS_LABEL[status] ?? status}
                            </span>
                        </div>
                    </div>

                    {/* QR expiry hint */}
                    {isConnecting && qrCode && (
                        <p className="text-[11px] text-secondary-400 text-center font-medium">
                            O QR Code é atualizado automaticamente a cada 30 segundos.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};
