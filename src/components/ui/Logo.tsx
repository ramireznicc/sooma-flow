import React from "react";

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className="text-3xl font-bold tracking-tight"
        style={{ fontFamily: '"Momo Trust Display", Ubuntu, sans-serif' }}
      >
        <span className="text-neutral-900 dark:text-neutral-100">S</span>
        <span className="text-[#7a4dc2]">ô</span>
        <span className="text-[#3baf9f]">ô</span>
        <span className="text-neutral-900 dark:text-neutral-100">ma</span>
        <span className="ml-2 font-medium text-2xl text-neutral-700 dark:text-neutral-400">Flow</span>
      </span>
    </div>
  );
};
