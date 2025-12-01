import { createContext } from "react";

interface UserContextType {
  name: string;
  role: string;
  email: string;
  isAuthenticated: boolean;
  updateUser: (name: string, role: string) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);
