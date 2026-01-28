import type { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { httpClient } from './httpClient';

// Constants for storage keys
const STORAGE_KEYS = {
    TOKEN: '@aggende:token',
    TENANT_ID: '@aggende:tenantId',
};

// Request Interceptor
const requestInterceptor = (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID);

    if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
    }

    if (tenantId) {
        config.headers.set('X-Tenant-ID', tenantId);
    } else {
        config.headers.set('X-Tenant-ID', '905f08e3-90fc-472d-be80-404d0b98fea5');
    }

    return config;
};

// Response Interceptor
const responseSuccessInterceptor = (response: any) => {
    return response.data;
};

const responseErrorInterceptor = async (error: AxiosError) => {
    if (error.response) {
        const { status } = error.response;

        if (status === 401) {
            // Handle unauthorized - usually clear session and redirect
            localStorage.removeItem(STORAGE_KEYS.TOKEN);
            localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
            // Optionally dispatch a logout event or redirect to login
            // For now, we rely on the UI to react to the failed request or empty storage
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        if (status === 403) {
            console.error('Access Forbidden');
        }

        if (status >= 500) {
            console.error('Server Error');
        }
    }

    return Promise.reject(error.response?.data || error.message);
};

export const setupInterceptors = () => {
    httpClient.interceptors.request.use(requestInterceptor);
    httpClient.interceptors.response.use(responseSuccessInterceptor, responseErrorInterceptor);
};
