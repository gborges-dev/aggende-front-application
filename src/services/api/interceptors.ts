import { type InternalAxiosRequestConfig, type AxiosResponse, AxiosError } from 'axios';
import api from './api';
import { useAuthStore } from '../../features/auth/authStore';

export const setupInterceptors = () => {
    // Request Interceptor
    api.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            const token = useAuthStore.getState().token;
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response Interceptor
    api.interceptors.response.use(
        (response: AxiosResponse) => response,
        (error: AxiosError) => {
            if (error.response?.status === 401) {
                useAuthStore.getState().logout();
                window.location.href = '/login';
            }
            return Promise.reject(error);
        }
    );
};
