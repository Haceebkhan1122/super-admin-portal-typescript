import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import * as CookiesNS from "js-cookie";
const Cookies = (CookiesNS as any)?.default ?? CookiesNS;
import { LoginResponse } from "../services/authApi";

interface AuthContextType {
  user: LoginResponse["user"] | null;
  token: string | null;
  setAuth: (data: LoginResponse) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // 🔹 Load persisted data on first render
  const storedUser = localStorage.getItem("auth_user");
  const storedToken = Cookies.get("Authorization")?.replace("Bearer ", "");

  const [user, setUser] = useState<LoginResponse["user"] | null>(
    storedUser ? JSON.parse(storedUser) : null
  );

  const [token, setToken] = useState<string | null>(storedToken ?? null);

  const setAuth = (data: LoginResponse) => {
    setUser(data.user);
    setToken(data.token);

    // persist
    Cookies.set("Authorization", `Bearer ${data.token}`);
    localStorage.setItem("auth_user", JSON.stringify(data.user));
  };

  const logout = () => {
    setUser(null);
    setToken(null);

    Cookies.remove("Authorization");
    localStorage.removeItem("auth_user");
  };

  const value: AuthContextType = {
    user,
    token,
    setAuth,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
