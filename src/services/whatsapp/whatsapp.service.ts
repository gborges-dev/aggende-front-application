import { httpClient } from '../api/httpClient';
import type { WhatsAppSession } from '../../types/whatsapp.types';

export const whatsappService = {
    async connect(): Promise<WhatsAppSession> {
        const { data } = await httpClient.post<WhatsAppSession>('/whatsapp/session/connect');
        return data;
    },

    async disconnect(): Promise<void> {
        await httpClient.post('/whatsapp/session/disconnect');
    },

    async getStatus(): Promise<WhatsAppSession> {
        const { data } = await httpClient.get<WhatsAppSession>('/whatsapp/session/status');
        return data;
    },

    async getQrCode(): Promise<{ qr: string }> {
        const { data } = await httpClient.get<{ qr: string }>('/whatsapp/session/qr');
        return data;
    },

    async getMessages(phone: string): Promise<any[]> {
        // Types for messages could be added in whatsapp.types.ts
        const { data } = await httpClient.get<any[]>(`/whatsapp/messages/${phone}`);
        return data;
    },

    async sendMessage(phone: string, message: string): Promise<void> {
        await httpClient.post('/whatsapp/messages/send', { phone, message });
    },
};
