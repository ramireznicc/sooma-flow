// src/components/ui/StatCard.tsx
import React from "react";
import { Card } from "./Card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string; // hex o var(--color-)
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  color = "var(--color-primary)",
}) => {
  return (
    <Card
      variant="surface2"
      className="flex items-center justify-between hover:shadow-[var(--shadow-glow)] transition-all duration-300"
    >
      <div className="flex flex-col gap-1">
        <p
          className="text-sm font-medium"
          style={{ color: "var(--color-text-muted)" }}
        >
          {title}
        </p>
        <h3
          className="text-2xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          {value}
        </h3>
      </div>
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shadow-inner"
        style={{
          backgroundColor: `${color}26`, // con opacidad
          color,
        }}
      >
        <Icon size={22} strokeWidth={2.5} />
      </div>
    </Card>
  );
};
