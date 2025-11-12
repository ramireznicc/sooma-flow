// src/components/ui/Input.tsx
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showPasswordToggle?: boolean;
  compact?: boolean; // Nueva prop para contextos compactos
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  showPasswordToggle = false,
  compact = false,
  type = "text",
  className = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div className="space-y-2 w-full">
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text)]">
          {label}
        </label>
      )}

      <div className="relative w-full">
        {/* Ícono izquierdo */}
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
            {leftIcon}
          </div>
        )}

        <input
          type={inputType}
          className={`
            w-full box-border
            ${compact ? "px-3 py-2" : "px-5 py-3"}
            ${leftIcon ? (compact ? "pl-10" : "pl-12") : ""}
            ${
              showPasswordToggle || rightIcon
                ? compact
                  ? "pr-10"
                  : "pr-12"
                : ""
            }
            border rounded-lg
            transition-all duration-[var(--transition-fast)] outline-none
            bg-[var(--color-surface-1)] text-[var(--color-text)]
            placeholder-[var(--color-text-muted)]
            focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent
            ${
              error
                ? "border-[var(--color-danger)] focus:ring-[var(--color-danger)]"
                : "border-[var(--color-border)]"
            }
            disabled:opacity-50 disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />

        {/* Ícono derecho (prioridad al toggle de password) */}
        {showPasswordToggle ? (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        ) : (
          rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
              {rightIcon}
            </div>
          )
        )}
      </div>

      {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}
      {helperText && !error && (
        <p className="text-sm text-[var(--color-text-muted)]">{helperText}</p>
      )}
    </div>
  );
};
