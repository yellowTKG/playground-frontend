import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./authContext";
import * as authApi from "../api/auth";
import type { User } from "../types";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const me = await authApi.getMe();
        setUser(me);
      } catch (e) {
        console.error(e);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    void init();
  }, []);

  async function login(username: string, password: string) {
    await authApi.login(username, password);
    const me = await authApi.getMe();
    if (!me) throw new Error("Login failed");
    setUser(me);
    return me;
  }

  async function logout() {
    await authApi.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
