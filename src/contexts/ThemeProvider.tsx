import React, { useState, useEffect, ReactNode } from "react";
import { ThemeContext, Theme } from "./themeContext";

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Leer el tema guardado en localStorage o usar 'light' por defecto
  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");
    return (savedTheme === "dark" || savedTheme === "light") ? savedTheme : "light";
  });

  // Aplicar el tema al documento cuando cambie
  useEffect(() => {
    const root = document.documentElement;

    // Remover ambas clases primero
    root.classList.remove("light", "dark");

    // Agregar la clase correspondiente
    root.classList.add(theme);

    // Guardar en localStorage
    localStorage.setItem("theme", theme);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
