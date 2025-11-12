// src/components/ui/SearchBar.tsx
import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/Input";

interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Buscar...",
  onSearch,
}) => {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        leftIcon={<Search size={20} />}
        rightIcon={
          query ? (
            <button
              onClick={handleClear}
              className="hover:scale-110 transition-transform duration-150"
              title="Limpiar"
              aria-label="Limpiar búsqueda"
            >
              <X size={16} />
            </button>
          ) : undefined
        }
      />
    </div>
  );
};
