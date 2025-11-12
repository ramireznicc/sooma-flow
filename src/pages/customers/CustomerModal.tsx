// src/pages/customers/CustomerModal.tsx
import React, { useState } from "react";
import { X, Edit2, Save, Undo2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Customer } from "@/data/customers";
import { Button } from "@/components/ui/Button";

interface CustomerModalProps {
  customer: Customer;
  onClose: () => void;
  onSave: (updatedCustomer: Customer) => void;
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  customer,
  onClose,
  onSave,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editable, setEditable] = useState<Customer>({ ...customer });
  const [isClosing, setIsClosing] = useState(false);

  const handleChange = (field: keyof Customer, value: string) =>
    setEditable((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    onSave(editable);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditable(customer);
  };

  const handleCloseWithAnimation = () => {
    setIsClosing(true);
    setTimeout(() => onClose(), 200);
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const fieldLabels: Record<string, string> = {
    name: "Nombre",
    company: "Empresa",
    email: "Correo Electrónico",
    phone: "Teléfono",
    address: "Dirección",
    city: "Ciudad",
    province: "Provincia",
    postalCode: "Código Postal",
    country: "País",
    taxId: "CUIT / Tax ID",
  };

  return (
    <div
      className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-200 ${
        isClosing ? "opacity-0" : "opacity-100"
      }`}
    >
      <Card
        variant="surface1"
        padding="sm" // 👈 Cambiado de "xl" a "sm" para reducir padding
        className={`relative max-w-lg w-full bg-[var(--color-surface-1)] h-[85vh] flex flex-col rounded-lg shadow-xl transition-all duration-200 ${
          isClosing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {/* HEADER FIJO CON PADDING MANUAL */}
        <div className="flex justify-between items-start px-6 pt-6 pb-4 sticky top-0 bg-[var(--color-surface-1)] z-10 border-b border-[var(--color-border)]">
          <h2
            className="text-xl font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            {editable.company || editable.name}
          </h2>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsEditing(true)}
                title="Editar"
              >
                <Edit2 size={18} />
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSave}
                  title="Guardar"
                  className="text-green-600 hover:text-green-700"
                >
                  <Save size={18} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCancel}
                  title="Cancelar edición"
                  className="text-yellow-600 hover:text-yellow-700"
                >
                  <Undo2 size={18} />
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCloseWithAnimation}
              title="Cerrar"
            >
              <X size={18} />
            </Button>
          </div>
        </div>

        {/* CUERPO CON SCROLL Y PADDING CONTROLADO */}
        <div className="flex-1 overflow-y-scroll px-6 py-4 space-y-3 text-sm">
          {/* ID */}
          <div>
            <label className="text-[var(--color-text-muted)] block text-xs mb-1">
              ID
            </label>
            <p>{editable.id}</p>
          </div>

          {/* Tipo */}
          <div>
            <label className="text-[var(--color-text-muted)] block text-xs mb-1">
              Tipo
            </label>
            <p>{editable.type === "company" ? "Empresa" : "Individual"}</p>
          </div>

          {/* Campos editables */}
          {(
            [
              "name",
              "company",
              "email",
              "phone",
              "address",
              "city",
              "province",
              "postalCode",
              "country",
              "taxId",
            ] as (keyof Customer)[]
          ).map(
            (field) =>
              editable[field] !== undefined && (
                <div key={field}>
                  <label className="text-[var(--color-text-muted)] capitalize block text-xs mb-1">
                    {fieldLabels[field] || field}
                  </label>
                  {isEditing ? (
                    <Input
                      value={String(editable[field] ?? "")}
                      onChange={(e) => handleChange(field, e.target.value)}
                      className="text-sm"
                      compact
                    />
                  ) : (
                    <p>{String(editable[field]) || "—"}</p>
                  )}
                </div>
              )
          )}

          {/* Estado */}
          <p className="text-xs mt-3 text-[var(--color-text-muted)]">
            Estado:{" "}
            <span
              className={
                editable.status === "active" ? "text-green-500" : "text-red-500"
              }
            >
              {editable.status === "active" ? "Activo" : "Inactivo"}
            </span>
          </p>

          {/* Fecha */}
          <p className="text-xs text-[var(--color-text-muted)]">
            Registrado: {formatDate(editable.createdAt)}
          </p>

          {/* Notas */}
          {editable.notes && (
            <div className="mt-3">
              <label className="text-[var(--color-text-muted)] block text-xs mb-1">
                Notas
              </label>
              {isEditing ? (
                <Input
                  value={editable.notes ?? ""}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  className="text-sm"
                  compact
                />
              ) : (
                <p className="text-[var(--color-text-muted)]">
                  {editable.notes}
                </p>
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
