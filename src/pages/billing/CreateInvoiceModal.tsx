// src/pages/billing/CreateInvoiceModal.tsx
import React, { useState } from "react";
import { customers } from "@/data/customers";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { X, Plus, Trash2, Save } from "lucide-react";

interface CreateInvoiceModalProps {
  onClose: () => void;
  onSave: (invoiceData: any) => void;
}

interface InvoiceItem {
  description: string;
  quantity: number;
  price: number;
}

export const CreateInvoiceModal: React.FC<CreateInvoiceModalProps> = ({
  onClose,
  onSave,
}) => {
  const [customerId, setCustomerId] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [dueDate, setDueDate] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: "", quantity: 1, price: 0 },
  ]);

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, price: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  };

  const calculateIVA = () => {
    return calculateSubtotal() * 0.21;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateIVA();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCustomer = customers.find((c) => c.id === customerId);
    if (!selectedCustomer) {
      alert("Por favor selecciona un cliente");
      return;
    }

    const hasEmptyItems = items.some(
      (item) => !item.description || item.quantity <= 0 || item.price <= 0
    );
    if (hasEmptyItems) {
      alert("Por favor completa todos los items correctamente");
      return;
    }

    const invoiceData = {
      customerId,
      customer: selectedCustomer.company || selectedCustomer.name,
      date,
      dueDate,
      items,
      amount: calculateTotal(),
      status: "pending" as const,
    };

    onSave(invoiceData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--color-surface-1)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-[var(--color-surface-2)] border-b border-[var(--color-border)] px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Nueva Factura
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content - Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Información básica */}
          <Card variant="surface2" padding="md">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
              Información Básica
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Cliente */}
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                  Cliente *
                </label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-[var(--color-surface-1)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  <option value="">Seleccionar cliente...</option>
                  {customers
                    .filter((c) => c.status === "active")
                    .map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.company || customer.name} - {customer.email}
                      </option>
                    ))}
                </select>
              </div>

              {/* Fecha de emisión */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                  Fecha de Emisión *
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              {/* Fecha de vencimiento */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                  Fecha de Vencimiento *
                </label>
                <Input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Items */}
          <Card variant="surface2" padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                Items
              </h3>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={addItem}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Agregar Item
              </Button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-2 items-end p-3 bg-[var(--color-surface-1)] rounded-lg border border-[var(--color-border)]"
                >
                  {/* Descripción */}
                  <div className="col-span-12 md:col-span-5">
                    <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
                      Descripción
                    </label>
                    <Input
                      type="text"
                      placeholder="Descripción del producto/servicio"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(index, "description", e.target.value)
                      }
                      required
                    />
                  </div>

                  {/* Cantidad */}
                  <div className="col-span-6 md:col-span-2">
                    <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
                      Cantidad
                    </label>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", parseInt(e.target.value))
                      }
                      required
                    />
                  </div>

                  {/* Precio unitario */}
                  <div className="col-span-6 md:col-span-2">
                    <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
                      Precio Unit.
                    </label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(index, "price", parseFloat(e.target.value))
                      }
                      required
                    />
                  </div>

                  {/* Subtotal */}
                  <div className="col-span-10 md:col-span-2">
                    <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
                      Subtotal
                    </label>
                    <div className="px-3 py-2 bg-[var(--color-surface-3)] border border-[var(--color-border)] rounded-lg text-sm font-medium text-[var(--color-text-primary)]">
                      {formatCurrency(item.quantity * item.price)}
                    </div>
                  </div>

                  {/* Eliminar */}
                  <div className="col-span-2 md:col-span-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(index)}
                      disabled={items.length === 1}
                      className="text-red-500 hover:bg-red-500/10"
                      title="Eliminar item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Resumen de totales */}
          <Card variant="surface2" padding="md">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
              Resumen
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  Subtotal
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {formatCurrency(calculateSubtotal())}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  IVA (21%)
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {formatCurrency(calculateIVA())}
                </span>
              </div>
              <div className="pt-2 border-t border-[var(--color-border)] flex justify-between">
                <span className="text-xl font-bold text-[var(--color-text-primary)]">
                  Total
                </span>
                <span className="text-xl font-bold text-[var(--color-primary)]">
                  {formatCurrency(calculateTotal())}
                </span>
              </div>
            </div>
          </Card>

          {/* Footer con acciones */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Crear Factura
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
