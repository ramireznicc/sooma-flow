// src/components/layout/Sidebar.tsx
import {
  LayoutDashboard,
  Package,
  Users,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@components/ui/Logo";
import { LogoSmall } from "@components/ui/LogoSmall";
import { UserBadge } from "@/components/ui/UserBadge";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Productos", icon: Package, path: "/products" },
  { name: "Facturación", icon: FileText, path: "/billing" },
  { name: "Clientes", icon: Users, path: "/customers" },
  { name: "Configuración", icon: Settings, path: "/settings" },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const location = useLocation();

  return (
    <aside
      // dentro de <aside>
      className={cn(
        "h-screen transition-all duration-300 ease-in-out flex flex-col fixed left-0 top-0 z-40",
        collapsed
          ? "w-20 bg-[var(--color-bg)]"
          : "w-64 bg-[var(--color-surface-1)] dark:bg-[var(--color-surface-1)]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3">
        <div
          className={cn(
            "flex items-center transition-all duration-300 ease-in-out",
            collapsed ? "justify-center w-full mr-3" : ""
          )}
        >
          {collapsed ? <LogoSmall /> : <Logo />}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-neutral-500 hover:text-neutral-300 transition-all duration-200"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navegación */}
      <nav className="flex-1 mt-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <div key={item.name} className="relative group">
              <Link
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out",
                  active
                    ? "text-[#7a4dc2]"
                    : "text-neutral-700 dark:text-neutral-400"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0 transition-all duration-200",
                    active
                      ? "text-[#7a4dc2]"
                      : "text-neutral-500 dark:text-neutral-400 group-hover:text-[#3baf9f]"
                  )}
                />
                <span
                  className={cn(
                    "ml-3 whitespace-nowrap transform transition-all duration-300 ease-in-out origin-left overflow-hidden",
                    collapsed
                      ? "opacity-0 -translate-x-4 w-0"
                      : "opacity-100 translate-x-0 w-auto"
                  )}
                >
                  {item.name}
                </span>
              </Link>

              {/* Tooltip visible solo cuando está colapsado */}
              {collapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 text-xs text-white dark:text-neutral-100 bg-neutral-800 dark:bg-neutral-700 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-50">
                  {item.name}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User */}
      <div className="mx-2 mb-2 select-none">
        <UserBadge collapsed={collapsed} />
      </div>
    </aside>
  );
}
