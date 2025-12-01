import React, { useState, useEffect, ReactNode } from "react";
import { UserContext } from "./userContext";

export const UserProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Inicializar directamente desde localStorage para evitar timing issues
  const [name, setName] = useState(() => localStorage.getItem("userName") || "");
  const [role, setRole] = useState(() => localStorage.getItem("userRole") || "");
  const [email, setEmail] = useState(() => localStorage.getItem("userEmail") || "");
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("isAuthenticated") === "true"
  );

  // Escuchar cambios en los datos del usuario
  useEffect(() => {
    const handleUserDataUpdate = () => {
      const savedName = localStorage.getItem("userName");
      const savedRole = localStorage.getItem("userRole");
      const savedEmail = localStorage.getItem("userEmail");
      const savedAuth = localStorage.getItem("isAuthenticated");

      setName(savedName || "");
      setRole(savedRole || "");
      setEmail(savedEmail || "");
      setIsAuthenticated(savedAuth === "true");
    };

    // Escuchar evento personalizado
    window.addEventListener("userDataUpdated", handleUserDataUpdate);

    return () => {
      window.removeEventListener("userDataUpdated", handleUserDataUpdate);
    };
  }, []);

  const updateUser = (newName: string, newRole: string) => {
    setName(newName);
    setRole(newRole);
    localStorage.setItem("userName", newName);
    localStorage.setItem("userRole", newRole);
  };

  const logout = () => {
    setName("");
    setRole("");
    setEmail("");
    setIsAuthenticated(false);
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("isAuthenticated");
    // NO borrar rememberMe, savedEmail, savedPassword - deben persistir para próximos logins
  };

  return (
    <UserContext.Provider value={{ name, role, email, isAuthenticated, updateUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};
