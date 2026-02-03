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

export interface AdminUpdate {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    role: UserRole
}

export interface CreateUserData {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface UsersContextType {
    users: User[] | [],
    loading: boolean,
    setUsers: React.Dispatch<React.SetStateAction<User[] | []>>,
    getAllUsers: () => Promise<{success: boolean, message?: string}>,
    deleteUser: (id: number) => Promise<{success: boolean, message?: string}>,
    updateUser: (id: number, data: AdminUpdate) => Promise<{success: boolean, message?: string, user?: User}>,
    createUser: (data: CreateUserData) => Promise<{success: boolean, message?: string, user?: User}>
}