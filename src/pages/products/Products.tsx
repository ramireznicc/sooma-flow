// src/pages/products/Products.tsx
import React, { useState } from "react";
import { products as initialProducts } from "@/data/products";
import { ProductTable } from "@/components/ui/ProductTable";
import { SearchBar } from "@/components/ui/SearchBar";

export const Products: React.FC = () => {
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);

  const handleSearch = (value: string) => {
    const lowerValue = value.toLowerCase();
    const filtered = initialProducts.filter((p) =>
      p.name.toLowerCase().includes(lowerValue)
    );
    setFilteredProducts(filtered);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 fade-in flex flex-col gap-6">
      <SearchBar placeholder="Buscar productos..." onSearch={handleSearch} />
      <ProductTable products={filteredProducts} />
    </div>
  );
};
