'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Spinner } from '@heroui/react';

export interface AuthUser {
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

export interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  removeToken: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Parse JWT payload without verification (client-side only)
function parseJwt(token: string): AuthUser | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);
    return {
      user_id: payload.user_id || "",
      user_name: payload.user_name || "",
      user_status: payload.user_status || "",
      internal: payload.internal ?? false,
      client_id: payload.client_id || "",
      client_name: payload.client_name || "",
      client_group_id: payload.client_group_id || "",
      client_group_name: payload.client_group_name || "",
      roles: payload.roles || {},
    };
  } catch {
    return null;
  }
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (token) {
        const parsedUser = parseJwt(token);
        if (parsedUser) {
          setAccessToken(token);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } else {
          sessionStorage.removeItem("access_token");
        }
      }
    } catch (error){
      console.error("Error in AuthProvider:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setToken = (token: string) => {
    const parsedUser = parseJwt(token);
    if (parsedUser) {
      sessionStorage.setItem("access_token", token);
      setAccessToken(token);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  };

  const removeToken = () => {
    sessionStorage.removeItem("access_token");
    setAccessToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isLoading,
        isAuthenticated,
        setToken,
        removeToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
