export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'admin' | 'staff' | 'customer';
    tenantId: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface LoginParams {
    username?: string;
    email?: string;
    password?: string;
}

export interface RegisterUserDTO {
    name: string;
    email: string;
    role: 'admin' | 'staff' | 'customer';
    firmId?: string;
}

export interface ConfirmAccountDTO {
    token: string;
    password: string;
    confirmPassword: string;
}

export interface ChangePasswordDTO {
    newPassword: string;
    newPasswordConfirmation: string;
}
