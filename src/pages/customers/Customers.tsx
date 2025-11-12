// src/pages/customers/Customers.tsx
import React, { useState, useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Button } from "@/components/ui/Button";
import { customers as initialData, Customer } from "@/data/customers";
import { CustomerModal } from "./CustomerModal";

export const Customers: React.FC = () => {
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>(initialData);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);

  const filteredCustomers = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.company?.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [query, customers]);

  const handleSaveCustomer = (updatedCustomer: Customer) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c))
    );
    setSelectedCustomer(updatedCustomer);
  };

  const handleAddCustomer = (newCustomer: Customer) => {
    setCustomers((prev) => [...prev, newCustomer]);
    setIsAddingCustomer(false);
  };

  return (
    <div className="w-full flex justify-center fade-in">
      <div className="w-full max-w-4xl px-4 sm:px-8 py-10">
        {/* Barra de búsqueda + botón */}
        <div className="flex gap-4 mb-8 items-center flex-wrap sm:flex-nowrap">
          <div className="flex-1">
            <SearchBar onSearch={setQuery} placeholder="Buscar cliente..." />
          </div>
          <Button variant="primary" onClick={() => setIsAddingCustomer(true)}>
            + Añadir Cliente
          </Button>
        </div>

        {/* Lista de resultados */}
        {query.trim() && (
          <div className="space-y-3">
            {filteredCustomers.map((customer) => (
              <Card
                key={customer.id}
                variant="surface1"
                padding="md"
                className="cursor-pointer border border-transparent hover:border-[color:var(--color-border-hover)] transition-all duration-200"
                onClick={() => setSelectedCustomer(customer)}
                style={{
                  borderColor: "var(--color-border)",
                }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p
                      className="text-base font-semibold mb-1 transition-colors duration-200 group-hover:text-[var(--color-accent)]"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {customer.company || customer.name}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {customer.name} • ID: {customer.id}
                    </p>
                  </div>
                  <svg
                    className="w-5 h-5 text-[var(--color-text-muted)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Card>
            ))}

            {filteredCustomers.length === 0 && (
              <Card variant="surface1" padding="md">
                <p className="text-sm text-[var(--color-text-muted)] text-center">
                  No se encontraron clientes que coincidan con "{query}".
                </p>
              </Card>
            )}
          </div>
        )}

        {/* Estado inicial sin búsqueda */}
        {!query.trim() && (
          <div className="text-center py-16">
            <p className="text-[var(--color-text-muted)] text-lg">
              Buscá un cliente o añadí uno nuevo
            </p>
          </div>
        )}

        {/* Modales */}
        {selectedCustomer && (
          <CustomerModal
            key={selectedCustomer.id}
            customer={selectedCustomer}
            onClose={() => setSelectedCustomer(null)}
            onSave={handleSaveCustomer}
          />
        )}
        {isAddingCustomer && (
          <CustomerModal
            customer={null}
            onClose={() => setIsAddingCustomer(false)}
            onSave={handleAddCustomer}
          />
        )}
      </div>
    </div>
  );
};
