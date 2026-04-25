import * as CookiesNS from "js-cookie";
const Cookies = (CookiesNS as any)?.default ?? CookiesNS;
import { useState } from "react";
import { loginUser } from "../services/authApi";
import { useAuth } from "../context/AuthContext";

export const useLogin = () => {
   const { setAuth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await loginUser({ email, password });
      if (data?.token) {
        Cookies.set("Authorization", `Bearer ${data.token}`);
        setAuth(data);
      }

      return data;
    } catch (err) {
      setError("Invalid email or password");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
