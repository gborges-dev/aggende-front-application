export type WhatsAppStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'ERROR';

export interface WhatsAppSession {
    status: WhatsAppStatus;
    qrCode?: string;
}
