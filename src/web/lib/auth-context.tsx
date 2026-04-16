import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  programs: LoyaltyProgram[];
}

interface LoyaltyProgram {
  id: string;
  airline: string;
  programName: string;
  memberId: string;
  tier: string;
  totalMiles: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USER: User = {
  id: "1",
  name: "Carlos Mendes",
  email: "carlos@example.com",
  programs: [
    { id: "1", airline: "LATAM", programName: "LATAM Pass", memberId: "LA-7842193", tier: "Black", totalMiles: 84320 },
    { id: "2", airline: "Gol", programName: "Smiles", memberId: "SM-3391045", tier: "Prata", totalMiles: 22150 },
    { id: "3", airline: "Azul", programName: "TudoAzul", memberId: "TA-9927634", tier: "Ouro", totalMiles: 41800 },
  ]
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("fs_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const u = { ...DEMO_USER, email };
    setUser(u);
    localStorage.setItem("fs_user", JSON.stringify(u));
  };

  const signup = async (name: string, email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const u = { ...DEMO_USER, name, email, programs: [] };
    setUser(u);
    localStorage.setItem("fs_user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("fs_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
