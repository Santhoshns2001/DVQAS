import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AuthContextValue, AuthUser, LoginPayload } from "@/types/auth.types";
import { authApi } from "@/api/auth.api";
import { STORAGE_KEYS } from "@/utils/constants";

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Hydrate session from storage on first load
  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEYS.accessToken);
    const storedUser = localStorage.getItem(STORAGE_KEYS.user);
    if (storedToken && storedUser) {
      setAccessToken(storedToken);
      setUser(JSON.parse(storedUser) as AuthUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (payload: LoginPayload) => {
    const response = await authApi.login(payload);
    setUser(response.user);
    setAccessToken(response.accessToken);

    const storage = payload.rememberMe ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEYS.accessToken, response.accessToken);
    storage.setItem(STORAGE_KEYS.refreshToken, response.refreshToken);
    storage.setItem(STORAGE_KEYS.user, JSON.stringify(response.user));
    // Mirror to localStorage as well so route guards work consistently
    localStorage.setItem(STORAGE_KEYS.accessToken, response.accessToken);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(response.user));
  };

  const logout = () => {
    authApi.logout().catch(() => undefined);
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    localStorage.removeItem(STORAGE_KEYS.refreshToken);
    localStorage.removeItem(STORAGE_KEYS.user);
    sessionStorage.clear();
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      accessToken,
      isAuthenticated: Boolean(user && accessToken),
      isLoading,
      login,
      logout,
    }),
    [user, accessToken, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
