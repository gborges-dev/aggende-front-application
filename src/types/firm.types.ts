export interface Address {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
}

export interface ResponsibleUser {
    name: string;
    email: string;
    phone: string;
}

export interface Firm {
    id: string;
    name: string;
    cnpj: string;
    phone: string;
    email: string;
    address: Address;
    responsible: ResponsibleUser;
    active: boolean;
}

export interface CreateFirmDTO extends Omit<Firm, 'id' | 'active'> { }
export interface UpdateFirmDTO extends Partial<CreateFirmDTO> { }
