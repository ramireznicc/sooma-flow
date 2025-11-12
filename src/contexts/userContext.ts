import { createContext } from "react";

interface UserContextType {
  name: string;
  role: string;
  updateUser: (name: string, role: string) => void;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);
