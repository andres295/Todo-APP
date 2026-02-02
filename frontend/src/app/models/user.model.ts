export interface User {
    id: string;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    exists: boolean;
    user: User;
}
