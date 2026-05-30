export interface LoginRequest {
    username: string
    password: string
}


export interface LoginResponse {
    username: string;
    token: string;
    refresh_token: string;
}