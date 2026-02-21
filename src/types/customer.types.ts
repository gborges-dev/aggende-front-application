import type { UserRole } from './provider.types';

export interface CustomerUser {
    id: string;
    name: string;
    email: string;
    phone?: string;
    active: boolean;
    type: UserRole;
}

export interface Customer {
    id: string;
    user: CustomerUser;
}

export type CreateCustomerDTO = {
    name: string;
    email: string;
    phone?: string;
    password: string;
    type: 'CLIENT';
};

export type UpdateCustomerDTO = {
    name: string;
    email: string;
    phone?: string;
    password?: string;
    active?: boolean;
    type?: UserRole;
};
