// src/pages/customers/Customers.tsx
import React, { useState, useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { customers as initialData, Customer } from "@/data/customers";
import { CustomerModal } from "./CustomerModal";

export const Customers: React.FC = () => {
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>(initialData);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );

  const filteredCustomers = useMemo(() => {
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

  return (
    <div className="w-full px-6 py-10 fade-in">
      <h1
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--color-text-primary)" }}
      >
        Clientes
      </h1>

      <div className="mb-6 max-w-md">
        <SearchBar onSearch={setQuery} placeholder="Buscar cliente..." />
      </div>

      {/* Lista */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCustomers.map((customer) => (
          <Card
            key={customer.id}
            variant="surface1"
            padding="md"
            className="cursor-pointer hover:shadow-lg transition-transform duration-200 hover:scale-[1.02]"
            onClick={() => setSelectedCustomer(customer)}
          >
            <p
              className="text-sm font-semibold mb-1"
              style={{ color: "var(--color-text-primary)" }}
            >
              {customer.company || customer.name}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              ID: {customer.id}
            </p>
          </Card>
        ))}

        {filteredCustomers.length === 0 && (
          <p className="text-sm text-[var(--color-text-muted)]">
            No se encontraron clientes.
          </p>
        )}
      </div>

      {selectedCustomer && (
        <CustomerModal
          key={selectedCustomer.id}
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          onSave={handleSaveCustomer}
        />
      )}
    </div>
  );
};
