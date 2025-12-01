// src/layouts/Sidebar.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { LogoSmall } from "@/components/ui/LogoSmall";
import { UserBadge } from "@/components/ui/UserBadge";
import { Link, useLocation } from "react-router-dom";
import { menuEntries } from "@/config/menuEntries";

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
      className={cn(
        "h-screen transition-all duration-300 ease-in-out flex flex-col fixed left-0 top-0 z-40 overflow-hidden",
        collapsed
          ? "w-20 bg-background"
          : "w-64 bg-neutral-50 dark:bg-neutral-800"
      )}
    >
      {/* Header with Logo */}
      <div className="p-4 flex items-center justify-between flex-shrink-0">
        {collapsed ? <LogoSmall /> : <Logo />}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md hover:bg-accent/10 transition-colors text-muted-foreground hover:text-foreground"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-hide">
        {menuEntries.map((entry) => {
          const Icon = entry.icon;
          const active = location.pathname === entry.path;

          return (
            <Link
              key={entry.name}
              to={entry.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-all duration-200 group",
                collapsed && "justify-center",
                active && "text-[#7a4dc2]",
                !active && "text-neutral-700 dark:text-neutral-400"
              )}
              title={collapsed ? entry.name : undefined}
            >
              <Icon
                size={20}
                className={cn(
                  "flex-shrink-0 transition-all duration-200",
                  active && "text-[#7a4dc2]",
                  !active && "text-neutral-500 dark:text-neutral-400 group-hover:text-[#3baf9f]"
                )}
              />
              {!collapsed && (
                <span className="font-medium text-sm whitespace-nowrap">
                  {entry.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="mx-2 mb-2 select-none flex-shrink-0">
        <UserBadge collapsed={collapsed} />
      </div>
    </aside>
  );
}
