// src/pages/customers/CustomerModal.tsx
import React, { useState, useEffect } from "react";
import { X, Edit2, Save, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Customer } from "@/data/customers";
import { Button } from "@/components/ui/Button";
import { Toast, ToastType } from "@/components/ui/Toast";

interface CustomerModalProps {
  customer: Customer | null;
  onClose: () => void;
  onSave: (updatedCustomer: Customer) => void;
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  customer,
  onClose,
  onSave,
}) => {
  const isNew = !customer;
  const [isEditing, setIsEditing] = useState(isNew);
  const [isClosing, setIsClosing] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const [editable, setEditable] = useState<Customer>(
    customer || {
      id: `CUST-${Date.now()}`,
      name: "",
      company: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      province: "",
      postalCode: "",
      country: "",
      taxId: "",
      status: "active",
      type: "individual",
      createdAt: new Date().toISOString(),
      notes: "",
    }
  );

  useEffect(() => {
    if (customer) setEditable({ ...customer });
  }, [customer]);

  const handleChange = (field: keyof Customer, value: string) =>
    setEditable((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    // Validación
    if (!editable.name.trim() && !(editable.company ?? "").trim()) {
      setToast({
        message: "Debe ingresar al menos un nombre o una empresa",
        type: "error",
      });
      return;
    }

    onSave(editable);
    setIsEditing(false);
    setToast({
      message: isNew
        ? "Cliente añadido correctamente"
        : "Cambios guardados correctamente",
      type: "success",
    });

    // Cerrar modal después de guardar (opcional)
    if (isNew) {
      setTimeout(() => handleCloseWithAnimation(), 1500);
    }
  };

  const handleCancel = () => {
    if (isNew) {
      onClose();
    } else {
      setIsEditing(false);
      setEditable(customer!);
    }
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
    <>
      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-200 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
      >
        <Card
          variant="surface1"
          padding="sm"
          className={`relative max-w-lg w-full bg-[var(--color-surface-1)] h-[85vh] flex flex-col rounded-lg shadow-xl transition-all duration-200 ${
            isClosing ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          {/* HEADER */}
          <div className="flex justify-between items-start px-6 pt-6 pb-4 sticky top-0 bg-[var(--color-surface-1)] z-10 border-b border-[var(--color-border)]">
            <h2
              className="text-xl font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              {isNew
                ? "Añadir Cliente"
                : editable.company || editable.name || "Cliente"}
            </h2>

            <div className="flex items-center gap-2">
              {!isEditing && !isNew && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsEditing(true)}
                  title="Editar"
                >
                  <Edit2 size={18} />
                </Button>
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

          {/* CUERPO */}
          <div className="flex-1 overflow-y-scroll px-6 py-4 space-y-3 text-sm">
            {/* ID solo si existe */}
            {!isNew && (
              <div>
                <label className="text-[var(--color-text-muted)] block text-xs mb-1">
                  ID
                </label>
                <p>{editable.id}</p>
              </div>
            )}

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
            ).map((field) => (
              <div key={field}>
                <label className="text-[var(--color-text-muted)] capitalize block text-xs mb-1">
                  {fieldLabels[field] || field}
                </label>
                <Input
                  value={String(editable[field] ?? "")}
                  onChange={(e) => handleChange(field, e.target.value)}
                  className="text-sm"
                  compact
                  disabled={!isEditing}
                />
              </div>
            ))}

            {/* Notas */}
            <div className="mt-3">
              <label className="text-[var(--color-text-muted)] block text-xs mb-1">
                Notas
              </label>
              <Input
                value={editable.notes ?? ""}
                onChange={(e) => handleChange("notes", e.target.value)}
                className="text-sm"
                compact
                disabled={!isEditing}
              />
            </div>

            {/* Estado (solo lectura en modo nuevo) */}
            {!isNew && (
              <>
                <p className="text-xs mt-3 text-[var(--color-text-muted)]">
                  Estado:{" "}
                  <span
                    className={
                      editable.status === "active"
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {editable.status === "active" ? "Activo" : "Inactivo"}
                  </span>
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Registrado: {formatDate(editable.createdAt)}
                </p>
              </>
            )}
          </div>

          {/* BOTONES ABAJO */}
          <div className="flex justify-end gap-3 border-t border-[var(--color-border)] px-6 py-4">
            {isEditing ? (
              <>
                <Button
                  variant="primary"
                  onClick={handleSave}
                  className="flex items-center gap-2"
                >
                  {isNew ? <Plus size={16} /> : <Save size={16} />}
                  {isNew ? "Añadir Cliente" : "Guardar Cambios"}
                </Button>
                <Button variant="secondary" onClick={handleCancel}>
                  Cancelar
                </Button>
              </>
            ) : (
              <Button onClick={handleCloseWithAnimation}>Cerrar</Button>
            )}
          </div>
        </Card>
      </div>
    </>
  );
};
