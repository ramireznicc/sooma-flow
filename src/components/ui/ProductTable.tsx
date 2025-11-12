// src/components/ui/ProductTable.tsx
import React, { useState } from "react";
import { Button } from "./Button";

interface Product {
  id: number;
  name: string;
  stock: number;
  price: number;
}

interface ProductTableProps {
  products: Product[];
}

export const ProductTable: React.FC<ProductTableProps> = ({ products }) => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2
            className="text-2xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Productos
          </h2>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--color-text-muted)" }}
          >
            {products.length} productos en total
          </p>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="md"
          className="flex items-center justify-center"
        >
          + Agregar producto
        </Button>
      </div>

      {/* Table Container */}
      <div
        className="rounded-xl overflow-hidden shadow-lg"
        style={{
          backgroundColor: "var(--color-surface-1)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Table Head */}
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--color-surface-2)",
                  borderBottom: "2px solid var(--color-border)",
                }}
              >
                <th
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  ID
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Nombre
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Stock
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Precio
                </th>
                <th
                  className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Acciones
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="transition-all duration-200"
                  style={{
                    backgroundColor:
                      hoveredRow === product.id
                        ? "var(--color-surface-2)"
                        : "var(--color-surface-1)",
                    borderBottom: "1px solid var(--color-border)",
                  }}
                  onMouseEnter={() => setHoveredRow(product.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* ID */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="text-sm font-mono"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      #{product.id.toString().padStart(3, "0")}
                    </span>
                  </td>

                  {/* Nombre */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg"
                        style={{
                          backgroundColor: "var(--color-primary)",
                          color: "var(--color-text-inverse)",
                        }}
                      >
                        {product.name.charAt(0).toUpperCase()}
                      </div>
                      <span
                        className="font-medium"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {product.name}
                      </span>
                    </div>
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                      style={{
                        backgroundColor:
                          product.stock > 50
                            ? "rgba(22, 163, 74, 0.1)"
                            : product.stock > 20
                            ? "rgba(202, 138, 4, 0.1)"
                            : "rgba(220, 38, 38, 0.1)",
                        color:
                          product.stock > 50
                            ? "var(--color-success)"
                            : product.stock > 20
                            ? "var(--color-warning)"
                            : "var(--color-danger)",
                      }}
                    >
                      {product.stock} unidades
                    </span>
                  </td>

                  {/* Precio */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="text-lg font-semibold"
                      style={{ color: "var(--color-accent)" }}
                    >
                      ${product.price.toLocaleString("es-AR")}
                    </span>
                  </td>

                  {/* Acciones */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="p-2 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                        style={{
                          backgroundColor: "var(--color-surface-2)",
                          color: "var(--color-text-secondary)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--color-primary)";
                          e.currentTarget.style.color =
                            "var(--color-text-inverse)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--color-surface-2)";
                          e.currentTarget.style.color =
                            "var(--color-text-secondary)";
                        }}
                        title="Editar"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button
                        className="p-2 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                        style={{
                          backgroundColor: "var(--color-surface-2)",
                          color: "var(--color-text-secondary)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--color-danger)";
                          e.currentTarget.style.color =
                            "var(--color-text-inverse)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--color-surface-2)";
                          e.currentTarget.style.color =
                            "var(--color-text-secondary)";
                        }}
                        title="Eliminar"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="py-16 text-center">
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "var(--color-surface-2)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                style={{ color: "var(--color-text-muted)" }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <h3
              className="text-lg font-semibold mb-2"
              style={{ color: "var(--color-text-primary)" }}
            >
              No hay productos
            </h3>
            <p style={{ color: "var(--color-text-muted)" }}>
              Comienza agregando tu primer producto
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
