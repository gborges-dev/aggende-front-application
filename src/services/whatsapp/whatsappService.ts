import api from '../api/api';
import { type WhatsAppSession } from '../../types/whatsapp.types';

export const WhatsAppService = {
    getSession: async (): Promise<WhatsAppSession> => {
        const response = await api.get<WhatsAppSession>('/whatsapp/session');
        return response.data;
    },

    startSession: async (): Promise<void> => {
        await api.post('/whatsapp/session/start');
    },

    stopSession: async (): Promise<void> => {
        await api.post('/whatsapp/session/stop');
    },
};
