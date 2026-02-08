export interface ProviderUser {
    id: string;
    name: string;
    email: string;
    phone?: string;
    active: boolean;
}

export interface Provider {
    id: string;
    name: string;
    email: string;
    phone?: string;
    active: boolean;
    password?: string;
}

export type CreateProviderUserDTO = {
    name: string;
    email: string;
    phone?: string;
    password?: string;
};

export type CreateProviderDTO = {
    user: CreateProviderUserDTO;
    email?: string;
    specialties?: string[];
    active: boolean;
};
