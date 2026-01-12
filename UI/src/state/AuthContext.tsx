import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../utils/authApi";
import { tokenStore } from "../utils/tokenStore";

interface AuthContextValue {
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "tms_token";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(() => {
    return window.localStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    tokenStore.setTokenGetter(() => token);
  }, [token]);

  const login = async (username: string, password: string) => {
    const token = await authApi.login(username, password);
    setToken(token);
    window.localStorage.setItem(STORAGE_KEY, token);
  };

  const logout = () => {
    setToken(null);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
