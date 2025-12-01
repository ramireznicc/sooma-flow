// src/pages/billing/InvoiceDetailModal.tsx
import React from "react";
import { Invoice } from "@/data/invoices";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { X, Download, Check } from "lucide-react";

interface InvoiceDetailModalProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export const InvoiceDetailModal: React.FC<InvoiceDetailModalProps> = ({
  invoice,
  onClose,
}) => {
  if (!invoice) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getStatusInfo = (status: string) => {
    const statusMap = {
      paid: {
        label: "Pagada",
        color: "bg-green-500/10 text-green-500 border-green-500/20",
      },
      pending: {
        label: "Pendiente",
        color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      },
      overdue: {
        label: "Vencida",
        color: "bg-red-500/10 text-red-500 border-red-500/20",
      },
    };
    return statusMap[status as keyof typeof statusMap];
  };

  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const iva = subtotal * 0.21; // 21% IVA
  const total = subtotal + iva;

  const statusInfo = getStatusInfo(invoice.status);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--color-surface-1)] rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-[var(--color-surface-2)] border-b border-[var(--color-border)] px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
              {invoice.invoiceNumber}
            </h2>
            <span
              className={`inline-block px-3 py-1 rounded-md text-sm font-medium border mt-2 ${statusInfo.color}`}
            >
              {statusInfo.label}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Información del cliente */}
          <Card variant="surface2" padding="md">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">
              Información del Cliente
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Cliente
                </p>
                <p className="text-base font-medium text-[var(--color-text-primary)]">
                  {invoice.customer}
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  ID Cliente
                </p>
                <p className="text-base font-medium text-[var(--color-text-primary)]">
                  {invoice.customerId}
                </p>
              </div>
            </div>
          </Card>

          {/* Fechas */}
          <Card variant="surface2" padding="md">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">
              Fechas
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Fecha de Emisión
                </p>
                <p className="text-base font-medium text-[var(--color-text-primary)]">
                  {formatDate(invoice.date)}
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Fecha de Vencimiento
                </p>
                <p className="text-base font-medium text-[var(--color-text-primary)]">
                  {formatDate(invoice.dueDate)}
                </p>
              </div>
            </div>
          </Card>

          {/* Items */}
          <Card variant="surface2" padding="md">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">
              Detalle de Items
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-[var(--color-border)]">
                  <tr>
                    <th className="text-left py-2 text-sm font-semibold text-[var(--color-text-secondary)]">
                      Descripción
                    </th>
                    <th className="text-center py-2 text-sm font-semibold text-[var(--color-text-secondary)]">
                      Cantidad
                    </th>
                    <th className="text-right py-2 text-sm font-semibold text-[var(--color-text-secondary)]">
                      Precio Unit.
                    </th>
                    <th className="text-right py-2 text-sm font-semibold text-[var(--color-text-secondary)]">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {invoice.items.map((item, index) => (
                    <tr key={index}>
                      <td className="py-3 text-sm text-[var(--color-text-primary)]">
                        {item.description}
                      </td>
                      <td className="py-3 text-sm text-center text-[var(--color-text-primary)]">
                        {item.quantity}
                      </td>
                      <td className="py-3 text-sm text-right text-[var(--color-text-primary)]">
                        {formatCurrency(item.price)}
                      </td>
                      <td className="py-3 text-sm text-right font-medium text-[var(--color-text-primary)]">
                        {formatCurrency(item.quantity * item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Totales */}
          <Card variant="surface2" padding="md">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  Subtotal
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  IVA (21%)
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {formatCurrency(iva)}
                </span>
              </div>
              <div className="pt-2 border-t border-[var(--color-border)] flex justify-between">
                <span className="text-lg font-bold text-[var(--color-text-primary)]">
                  Total
                </span>
                <span className="text-lg font-bold text-[var(--color-primary)]">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer con acciones */}
        <div className="sticky bottom-0 bg-[var(--color-surface-2)] border-t border-[var(--color-border)] px-6 py-4 flex items-center justify-end gap-3">
          {invoice.status !== "paid" && (
            <Button variant="primary" className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              Marcar como Pagada
            </Button>
          )}
          <Button variant="secondary" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Descargar PDF
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </div>
    </div>
  );
};
