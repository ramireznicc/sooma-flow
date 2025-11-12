// src/pages/dashboard/Dashboard.tsx
import React from "react";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Package, TrendingUp, AlertTriangle, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export const Dashboard: React.FC = () => {
  // Datos simulados
  const data = [
    { name: "Ene", stock: 200 },
    { name: "Feb", stock: 240 },
    { name: "Mar", stock: 180 },
    { name: "Abr", stock: 300 },
    { name: "May", stock: 260 },
    { name: "Jun", stock: 320 },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8 fade-in">
      <div className="flex items-center justify-between">
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Panel de Control
        </h1>
        <Button size="sm" variant="primary">
          Actualizar datos
        </Button>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Productos"
          value="128"
          icon={Package}
          color="var(--color-accent)"
        />
        <StatCard
          title="Stock bajo"
          value="5"
          icon={AlertTriangle}
          color="var(--color-warning)"
        />
        <StatCard
          title="Ventas del mes"
          value="$245.000"
          icon={TrendingUp}
          color="var(--color-success)"
        />
        <StatCard
          title="Movimientos"
          value="47"
          icon={Activity}
          color="var(--color-primary)"
        />
      </div>

      {/* Gráfico */}
      <Card variant="surface1" padding="lg" className="w-full h-80">
        <h2
          className="text-lg font-semibold mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Evolución del Stock
        </h2>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, bottom: 10, left: -10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" stroke="var(--color-text-muted)" />
            <YAxis stroke="var(--color-text-muted)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-surface-2)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                color: "var(--color-text-primary)",
              }}
            />
            <Line
              type="monotone"
              dataKey="stock"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ r: 5, strokeWidth: 2, fill: "var(--color-primary)" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Actividad reciente */}
      <Card variant="surface2" padding="md">
        <h2
          className="text-lg font-semibold mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Actividad reciente
        </h2>
        <ul className="space-y-3">
          {[
            { text: 'Se agregó "Monitor Samsung 24” (+20)', type: "success" },
            { text: 'Se editó "Silla ergonómica" (stock: 5)', type: "warning" },
            { text: 'Se eliminó "Mouse Inalámbrico"', type: "danger" },
          ].map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-2"
              style={{
                color:
                  item.type === "success"
                    ? "var(--color-success)"
                    : item.type === "warning"
                    ? "var(--color-warning)"
                    : "var(--color-danger)",
              }}
            >
              <span className="text-lg">•</span>
              <span
                className="text-sm"
                style={{ color: "var(--color-text-primary)" }}
              >
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};
