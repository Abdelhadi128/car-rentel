export enum UserRole {
    Admin = 'admin',
    User = 'user'
}

export type User = {
    id: number,
    first_name: string,
    last_name: string,
    phone: string,
    email: string,
    role: UserRole,
    email_verified_at: string,
    created_at: Date,
    updated_at: Date
}

export interface UpdateUserData {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    // image : null | File
}