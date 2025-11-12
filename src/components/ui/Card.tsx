// src/components/ui/Card.tsx
import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "surface1" | "surface2" | "surface3";
  padding?: "sm" | "md" | "lg" | "xl";
  style?: React.CSSProperties;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  variant = "surface1",
  padding = "md",
  onClick,
}) => {
  const variants = {
    surface1: "bg-[var(--color-surface-1)] border-[var(--color-border)]",
    surface2: "bg-[var(--color-surface-2)] border-[var(--color-border)]",
    surface3: "bg-[var(--color-surface-3)] border-[var(--color-border)]",
  };

  const paddings = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  return (
    <div
      className={`
        ${variants[variant]}
        ${paddings[padding]}
        rounded-[var(--radius-lg)]
        shadow-[var(--shadow-soft)]
        transition-colors duration-[var(--transition-normal)]
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
