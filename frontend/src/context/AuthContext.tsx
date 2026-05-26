import React, { createContext, useContext, useEffect, useState } from "react";

export type User = {
  id: string;
  username: string;
  password: string;
};

const DEFAULT_USERS: User[] = [
  { id: "1", username: "admin", password: "admin123" },
];

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users] = useState<User[]>(DEFAULT_USERS);

  useEffect(() => {
    const storedUser = localStorage.getItem("hotelCurrentUser");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (username: string, password: string): boolean => {
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem("hotelCurrentUser", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hotelCurrentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}