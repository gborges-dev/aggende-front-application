export interface ProviderUser {
    id: string;
    name: string;
    email: string;
    phone?: string;
    active: boolean;
    type: UserRole;
}

export interface Provider {
    id: string;
    user: ProviderUser;
    specialties?: string[];
    password?: string;
}

export type CreateProviderUserDTO = {
    name: string;
    email: string;
    phone?: string;
    password?: string;
    type?: UserRole;
};

export type CreateProviderDTO = {
    name: string;
    email: string;
    phone?: string;
    password?: string;
    type?: UserRole;
};

export const UserType = {
    SECRETARY: 'SECRETARY',
    PROFESSIONAL: 'PROFESSIONAL',
    CLIENT: 'CLIENT'
} as const;

export type UserRole = keyof typeof UserType;

export type UpdateProviderDTO = {
    name: string;
    email: string;
    password?: string;
    phone?: string;
    type?: UserRole;
    active?: boolean;
};
