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

    const finalTenantId = tenantId || '905f08e3-90fc-472d-be80-404d0b98fea5';
    config.headers.set('X-Tenant-ID', finalTenantId);

    return config;
};

// Response Interceptor
const responseSuccessInterceptor = (response: any) => {
    return response.data;
};

const responseErrorInterceptor = async (error: AxiosError) => {
    if (error.response) {
        const { status, data, headers } = error.response;
        
        console.error('API Error Response:', {
            status,
            url: error.config?.url,
            method: error.config?.method,
            headers: error.config?.headers,
            responseData: data,
            responseHeaders: headers
        });

        if (status === 401) {
            console.log('401 Unauthorized - Clearing auth data');
            localStorage.removeItem(STORAGE_KEYS.TOKEN);
            localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
            
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        if (status === 403) {
            if (window.location.pathname !== '/forbidden') {
                window.location.href = '/forbidden';
            }
        }

        if (status >= 500) {
            console.error('Server Error (5xx) - Please contact support');
            console.error('Error details:', data);
        }
    } else if (error.request) {
        // A requisição foi feita mas não houve resposta
        console.error('No response received:', error.request);
    } else {
        // Algo aconteceu na configuração da requisição
        console.error('Request setup error:', error.message);
    }

    return Promise.reject(error.response?.data || error.message);
};

export const setupInterceptors = () => {
    httpClient.interceptors.request.use(requestInterceptor);
    httpClient.interceptors.response.use(responseSuccessInterceptor, responseErrorInterceptor);
};
