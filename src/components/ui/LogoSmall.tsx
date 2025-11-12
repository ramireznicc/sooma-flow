import React from "react";

export const LogoSmall: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <h1
      className={`font-['Momo_Trust_Display'] text-4xl font-semibold text-neutral-900 dark:text-neutral-100 select-none ${className}`}
    >
      <span className="text-[#7a4dc2]">ô</span>
      <span className="text-[#3baf9f]">ô</span>
    </h1>
  );
};
