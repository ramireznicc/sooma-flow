// src/pages/settings/Settings.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { User, Sun, Moon, LogOut } from "lucide-react";
import { useUser } from "@/hooks/useUser";
import { useTheme } from "@/hooks/useTheme";

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { name: userName, role: userRole, updateUser, logout } = useUser();
  const { theme, setTheme } = useTheme();

  const [name, setName] = useState(userName);
  const [role, setRole] = useState(userRole);
  const [isEditing, setIsEditing] = useState(false);

  const isDark = theme === "dark";

  // Sincronizar el estado local cuando cambien los datos del usuario
  useEffect(() => {
    setName(userName);
    setRole(userRole);
  }, [userName, userRole]);

  const handleSave = () => {
    updateUser(name, role);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(userName);
    setRole(userRole);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-10 fade-in">
      {/* Card de Perfil */}
      <Card variant="surface1" padding="lg" className="space-y-6 mb-6">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Perfil de usuario
        </h2>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-[var(--color-surface-2)]">
            <User className="w-8 h-8 text-[var(--color-text-muted)]" />
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            Información del perfil
          </p>
        </div>

        {/* Campos */}
        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium mb-1"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Nombre
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!isEditing}
              className="w-full"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Rol
            </label>
            <Input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={!isEditing}
              className="w-full"
            />
          </div>
        </div>

        {/* Botones */}
        <div className="flex items-center justify-end gap-2 pt-2">
          {!isEditing ? (
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Editar perfil
            </Button>
          ) : (
            <>
              <Button variant="secondary" onClick={handleCancel}>
                Cancelar
              </Button>
              <Button variant="primary" onClick={handleSave}>
                Guardar
              </Button>
            </>
          )}
        </div>

        {/* Botón de Cerrar Sesión */}
        <div className="pt-4 border-t border-[var(--color-border)]">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full flex items-center justify-center text-red-500 hover:text-red-600 hover:bg-red-500/10"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar sesión
          </Button>
        </div>
      </Card>

      {/* Card de Apariencia */}
      <Card variant="surface1" padding="lg" className="space-y-4">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Apariencia
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <p
              className="text-sm font-medium"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Tema de la aplicación
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              {isDark ? "Modo oscuro activado" : "Modo claro activado"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={!isDark ? "primary" : "ghost"}
              size="icon"
              onClick={() => setTheme("light")}
              className="transition-all duration-200"
              title="Modo claro"
            >
              <Sun className="w-4 h-4" />
            </Button>
            <Button
              variant={isDark ? "primary" : "ghost"}
              size="icon"
              onClick={() => setTheme("dark")}
              className="transition-all duration-200"
              title="Modo oscuro"
            >
              <Moon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
