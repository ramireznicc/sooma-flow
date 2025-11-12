import React, { useState, useEffect, ReactNode } from "react";
import { UserContext } from "./userContext";

export const UserProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [name, setName] = useState("Juan Pérez");
  const [role, setRole] = useState("Ventas");

  useEffect(() => {
    const savedName = localStorage.getItem("userName");
    const savedRole = localStorage.getItem("userRole");
    if (savedName) setName(savedName);
    if (savedRole) setRole(savedRole);
  }, []);

  const updateUser = (newName: string, newRole: string) => {
    setName(newName);
    setRole(newRole);
    localStorage.setItem("userName", newName);
    localStorage.setItem("userRole", newRole);
  };

  return (
    <UserContext.Provider value={{ name, role, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};
