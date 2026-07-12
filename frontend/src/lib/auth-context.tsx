import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Role } from "./permissions";
import { api, setTokens, clearTokens, getAccessToken } from "./api-client";
import { useQueryClient } from "@tanstack/react-query";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role?: Role) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: Role) => void; // kept for dev mode switching
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dev-only mock users for role switching without a backend call
const mockUsers: Record<Role, User> = {
  FLEET_MANAGER: { id: "dev-1", name: "Bob Fleet", email: "fleet@transitops.com", role: "FLEET_MANAGER" },
  DISPATCHER: { id: "dev-2", name: "Charlie Dispatch", email: "dispatch@transitops.com", role: "DISPATCHER" },
  SAFETY_OFFICER: { id: "dev-3", name: "Diana Safety", email: "safety@transitops.com", role: "SAFETY_OFFICER" },
  FINANCIAL_ANALYST: { id: "dev-4", name: "Eve Finance", email: "finance@transitops.com", role: "FINANCIAL_ANALYST" },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  // On mount, restore session from token
  useEffect(() => {
    const restoreSession = async () => {
      const token = getAccessToken();
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const userData = await api.get<User>("/auth/me");
        setUser(userData);
      } catch {
        clearTokens();
      } finally {
        setIsLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = async (email: string, password: string) => {
    const result = await api.post<{ user: User; accessToken: string; refreshToken: string }>(
      "/auth/login",
      { email, password }
    );
    setTokens(result.accessToken, result.refreshToken);
    setUser(result.user);
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      if (refreshToken) await api.post("/auth/logout", { refreshToken });
    } catch { /* ignore */ } finally {
      clearTokens();
      setUser(null);
      queryClient.clear();
    }
  };

  // Role switching for the demo login page (logs in as a preset mock user)
  const switchRole = (role: Role) => {
    // When used from login page demo, set mock user
    queryClient.clear();
    setUser(mockUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
