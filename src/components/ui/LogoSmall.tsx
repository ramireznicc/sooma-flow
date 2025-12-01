import React from "react";

export const LogoSmall: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <span
        className="text-2xl font-bold"
        style={{ fontFamily: '"Momo Trust Display", Ubuntu, sans-serif' }}
      >
        <span className="text-[#7a4dc2]">S</span>
        <span className="text-[#3baf9f]">F</span>
      </span>
    </div>
  );
};
