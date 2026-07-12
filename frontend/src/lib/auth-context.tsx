import React, { createContext, useContext, useState, ReactNode } from "react";
import { Role } from "./permissions";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

const mockUsers: Record<Role, User> = {
  FLEET_MANAGER: { id: "2", name: "Bob Fleet", email: "bob@transitops.com", role: "FLEET_MANAGER" },
  DISPATCHER: { id: "3", name: "Charlie Dispatch", email: "charlie@transitops.com", role: "DISPATCHER" },
  SAFETY_OFFICER: { id: "4", name: "Diana Safety", email: "diana@transitops.com", role: "SAFETY_OFFICER" },
  FINANCIAL_ANALYST: { id: "5", name: "Eve Finance", email: "eve@transitops.com", role: "FINANCIAL_ANALYST" },
};

interface AuthContextType {
  user: User | null;
  switchRole: (role: Role) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Default to FLEET_MANAGER for development purposes
  const [user, setUser] = useState<User | null>(mockUsers.FLEET_MANAGER);

  const switchRole = (role: Role) => {
    setUser(mockUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ user, switchRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
