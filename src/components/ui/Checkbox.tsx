// src/components/ui/Checkbox.tsx
import React from "react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  className = "",
  ...props
}) => {
  return (
    <label
      className={`flex items-center gap-2 cursor-pointer select-none ${className}`}
    >
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          className={`
            appearance-none w-5 h-5 rounded-[var(--radius-md)]
            border border-[var(--color-border)]
            bg-[var(--color-surface-1)]
            transition-all duration-[var(--transition-fast)]
            checked:bg-[var(--color-primary)]
            checked:border-[var(--color-primary)]
            peer
          `}
          {...props}
        />
        <svg
          className="absolute w-3.5 h-3.5 text-[var(--color-text-inverse)] opacity-0 peer-checked:opacity-100 transition-opacity duration-[var(--transition-fast)] pointer-events-none"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-7.389 7.389a1 1 0 01-1.414 0L3.293 9.475a1 1 0 111.414-1.414l4.01 4.01 6.682-6.682a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      {label && (
        <span className="text-sm text-[var(--color-text-muted)] leading-none">
          {label}
        </span>
      )}
    </label>
  );
};
