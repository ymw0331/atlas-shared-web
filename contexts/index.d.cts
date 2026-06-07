import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';

interface AuthUser {
    user_id: string;
    user_name: string;
    user_status: string;
    internal: boolean;
    client_id: string;
    client_name: string;
    client_group_id: string;
    client_group_name: string;
    roles: Record<string, string>;
}
interface AuthContextValue {
    user: AuthUser | null;
    accessToken: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    setToken: (token: string) => void;
    removeToken: () => void;
}
interface AuthProviderProps {
    children: ReactNode;
}
declare function AuthProvider({ children }: AuthProviderProps): react_jsx_runtime.JSX.Element;
declare function useAuth(): AuthContextValue;

export { type AuthContextValue, AuthProvider, type AuthUser, useAuth };
