import { httpClient } from './api/httpClient';

export interface SendMessageRequest {
    type: string;
    payload: Record<string, any>; // Dynamic payload as requested
    recipient: string;
}

export const messagesService = {
    async send(data: SendMessageRequest): Promise<void> {
        // TODO: Implement specific message handling logic when UI is ready
        await httpClient.post('/messages', data);
    },
};
