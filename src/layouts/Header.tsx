// src/layouts/Header.tsx
import React from "react";
import { useLocation } from "react-router-dom";
import { menuEntries } from "@/config/menuEntries";

export const Header: React.FC = () => {
  const location = useLocation();

  // Buscar la entrada del menú que coincida con la ruta actual
  const currentEntry = menuEntries.find(
    (entry) => entry.path === location.pathname
  );

  // Si no encuentra, mostrar un fallback
  if (!currentEntry) {
    return null;
  }

  const Icon = currentEntry.icon;

  return (
    <header className="flex items-center gap-3 mb-8">
      <div className="p-2 rounded-md bg-[var(--color-surface-2)]">
        <Icon
          size={22}
          className="text-[var(--color-accent-purple)]"
          strokeWidth={2.2}
        />
      </div>
      <h1
        className="text-2xl font-bold"
        style={{ color: "var(--color-text-primary)" }}
      >
        {currentEntry.name}
      </h1>
    </header>
  );
};
