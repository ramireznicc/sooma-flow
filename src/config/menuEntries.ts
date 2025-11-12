// src/config/menuEntries.ts
import {
  LayoutDashboard,
  Package,
  Users,
  FileText,
  Settings,
  LucideIcon,
} from "lucide-react";

export interface MenuEntry {
  name: string;
  icon: LucideIcon;
  path: string;
}

export const menuEntries: MenuEntry[] = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Productos", icon: Package, path: "/products" },
  { name: "Facturación", icon: FileText, path: "/billing" },
  { name: "Clientes", icon: Users, path: "/customers" },
  { name: "Configuración", icon: Settings, path: "/settings" },
];
