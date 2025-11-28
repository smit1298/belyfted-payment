import { create } from "zustand";

export interface LoginResponse {
    success: boolean;
    token: string;
    username: string;
}

interface AuthState {
    username: string;
    token: string;
    setAuth: (data: LoginResponse) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    username: "",
    token: "",
    setAuth: (data) =>
        set(() => ({
            username: data.username,
            token: data.token,
        })),
}));
