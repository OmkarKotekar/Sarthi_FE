export interface LoginRequest {
    userName: string;
    email: string;
    mobile: string;
    password: string;
}

export interface LoginResponse {
    name: string;
    profilePicture: string;
    token: string;
    planType: string;
    userPermissions: string[];
}