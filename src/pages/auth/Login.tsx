// src/pages/auth/Login.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { Checkbox } from "@components/ui/Checkbox";
import { Card } from "@components/ui/Card";
import { Logo } from "@components/ui/Logo";
import { LogIn } from "lucide-react";
import { validateUser } from "@/auth/users";

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Cargar credenciales guardadas al montar el componente
  useEffect(() => {
    const savedRememberMe = localStorage.getItem("rememberMe");
    if (savedRememberMe === "true") {
      const savedEmail = localStorage.getItem("savedEmail");
      const savedPassword = localStorage.getItem("savedPassword");

      if (savedEmail) setEmail(savedEmail);
      if (savedPassword) setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      const user = validateUser(email, password);

      if (user) {
        // Usuario autorizado - guardar datos en localStorage
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userRole", user.role);
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("isAuthenticated", "true");

        // Manejar "Recordarme"
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("savedEmail", email);
          localStorage.setItem("savedPassword", password);
        } else {
          // Si no está activado, limpiar credenciales guardadas
          localStorage.removeItem("rememberMe");
          localStorage.removeItem("savedEmail");
          localStorage.removeItem("savedPassword");
        }

        console.log("Login exitoso:", user.name);

        // Disparar evento personalizado para que UserProvider se actualice
        window.dispatchEvent(new Event("userDataUpdated"));

        setIsLoading(false);
        navigate("/dashboard");
      } else {
        // Credenciales incorrectas
        setError("Usuario no autorizado o contraseña incorrecta");
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="relative w-full max-w-md animate-fade-in">
        <Card className="p-8 shadow-[var(--shadow-soft)] transition-shadow duration-[var(--transition-normal)] hover:shadow-[var(--shadow-glow)]">
          {/* Logo */}
          <div className="flex flex-col items-center justify-center mb-8 gap-2">
            <Logo className="text-4xl text-[var(--color-primary)]" />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[var(--color-text)] mb-2">
              Iniciar sesión
            </h1>
            <p className="text-sm text-[var(--color-text-muted)]">
              Ingresa tus datos para continuar
            </p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Correo electrónico"
              type="email"
              placeholder="tu@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              showPasswordToggle
              required
            />

            <div className="flex items-center justify-between">
              <Checkbox
                label="Recordarme"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <a
                href="#"
                className="text-[var(--color-primary)] hover:underline font-medium"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full flex items-center justify-center"
            >
              <LogIn className="mr-2 h-4 w-4" />
              Entrar
            </Button>

            {error && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm text-center animate-fade-in">
                {error}
              </div>
            )}
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-[var(--color-border)] text-center">
            <p className="text-xs text-[var(--color-text-muted)]">
              © 2025 — Sooma Works · v0.1.0
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
