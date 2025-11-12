// src/components/ui/UserBadge.tsx
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/hooks/useUser"; // ✅ corregido import

interface UserBadgeProps {
  collapsed?: boolean;
}

export function UserBadge({ collapsed = false }: UserBadgeProps) {
  const { name, role } = useUser();

  return (
    <div
      className={cn(
        "flex items-center p-3 transition-all duration-300 ease-in-out",
        "justify-start"
      )}
    >
      <div className="flex items-center space-x-3 overflow-hidden">
        {/* Avatar */}
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[var(--color-surface-3)] dark:bg-neutral-800 shrink-0">
          <User className="h-5 w-5 text-[var(--color-text-muted)] dark:text-neutral-300" />
        </div>

        {/* Texto */}
        <div
          className={cn(
            "flex flex-col leading-tight transform transition-all duration-300 ease-in-out origin-left overflow-hidden",
            collapsed
              ? "opacity-0 -translate-x-4 w-0"
              : "opacity-100 translate-x-0 w-auto"
          )}
        >
          <span className="text-sm font-medium text-neutral-800 dark:text-white whitespace-nowrap">
            {name}
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}
