import { useState, useEffect, useCallback, useRef } from 'react';
import { whatsappService } from '../services/whatsapp/whatsapp.service';
import type { WhatsAppStatus } from '../types/whatsapp.types';

const POLL_INTERVAL_MS = 5_000; // re-verifica status a cada 5 s
const QR_REFRESH_INTERVAL_MS = 30_000; // QR expira ~30 s, recarrega antes

export const useWhatsApp = () => {
    const [status, setStatus] = useState<WhatsAppStatus>('DISCONNECTED');
    const [qrCode, setQrCode] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const statusPollRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const qrRefreshRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const stopPolling = useCallback(() => {
        if (statusPollRef.current) { clearInterval(statusPollRef.current); statusPollRef.current = null; }
        if (qrRefreshRef.current) { clearInterval(qrRefreshRef.current); qrRefreshRef.current = null; }
    }, []);

    // ── Fetch current status ─────────────────────────────────────────────────
    const fetchStatus = useCallback(async () => {
        try {
            const session = await whatsappService.getStatus();
            setStatus(session.status);
            if (session.qrCode) setQrCode(session.qrCode);

            // If connected, stop polling and clear QR
            if (session.status === 'CONNECTED') {
                stopPolling();
                setQrCode(null);
            }
        } catch {
            // Status endpoint might throw when session doesn't exist yet — ignore silently
        }
    }, [stopPolling]);

    // ── Fetch QR code ────────────────────────────────────────────────────────
    const fetchQrCode = useCallback(async () => {
        try {
            const { qr } = await whatsappService.getQrCode();
            if (qr) setQrCode(qr);
        } catch {
            // QR endpoint might not be ready immediately after connect — ignore
        }
    }, []);

    // ── Start connection (POST /connect) ─────────────────────────────────────
    const connect = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setQrCode(null);
        try {
            const session = await whatsappService.connect();
            setStatus(session.status ?? 'CONNECTING');
            if (session.qrCode) setQrCode(session.qrCode);

            // Begin polling status
            stopPolling();
            statusPollRef.current = setInterval(fetchStatus, POLL_INTERVAL_MS);

            // If no QR came in the initial response, poll for it too
            if (!session.qrCode) {
                // Try fetching QR once after a short delay so session is ready
                setTimeout(fetchQrCode, 1_500);
                qrRefreshRef.current = setInterval(fetchQrCode, QR_REFRESH_INTERVAL_MS);
            }
        } catch (err) {
            console.error(err);
            setError('Não foi possível iniciar a sessão. Tente novamente.');
            setStatus('ERROR');
        } finally {
            setIsLoading(false);
        }
    }, [stopPolling, fetchStatus, fetchQrCode]);

    // ── Disconnect ───────────────────────────────────────────────────────────
    const disconnect = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            await whatsappService.disconnect();
            setStatus('DISCONNECTED');
            setQrCode(null);
            stopPolling();
        } catch (err) {
            console.error(err);
            setError('Erro ao desconectar. Tente novamente.');
        } finally {
            setIsLoading(false);
        }
    }, [stopPolling]);

    // ── Manually refresh QR ──────────────────────────────────────────────────
    const refreshQrCode = useCallback(async () => {
        setError(null);
        await fetchQrCode();
    }, [fetchQrCode]);

    // ── On mount: check existing session ────────────────────────────────────
    useEffect(() => {
        fetchStatus();
        return () => stopPolling();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        status,
        qrCode,
        isLoading,
        error,
        connect,
        disconnect,
        refreshQrCode,
    };
};
