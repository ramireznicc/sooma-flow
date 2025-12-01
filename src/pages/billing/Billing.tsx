// src/pages/billing/Billing.tsx
import React, { useState } from "react";
import { invoices as initialInvoices, Invoice } from "@/data/invoices";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchBar } from "@/components/ui/SearchBar";
import { InvoiceDetailModal } from "./InvoiceDetailModal";
import { CreateInvoiceModal } from "./CreateInvoiceModal";
import {
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Download,
  Eye,
} from "lucide-react";

export const Billing: React.FC = () => {
  const [allInvoices, setAllInvoices] = useState(initialInvoices);
  const [filteredInvoices, setFilteredInvoices] = useState(initialInvoices);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "paid" | "pending" | "overdue"
  >("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Calcular estadísticas
  const totalAmount = allInvoices.reduce(
    (sum, inv) => sum + inv.amount,
    0
  );
  const paidAmount = allInvoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = allInvoices
    .filter((inv) => inv.status === "pending")
    .reduce((sum, inv) => sum + inv.amount, 0);
  const overdueAmount = allInvoices
    .filter((inv) => inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleSearch = (value: string) => {
    const lowerValue = value.toLowerCase();
    let filtered = allInvoices.filter(
      (inv) =>
        inv.invoiceNumber.toLowerCase().includes(lowerValue) ||
        inv.customer.toLowerCase().includes(lowerValue)
    );

    if (statusFilter !== "all") {
      filtered = filtered.filter((inv) => inv.status === statusFilter);
    }

    setFilteredInvoices(filtered);
  };

  const handleStatusFilter = (
    status: "all" | "paid" | "pending" | "overdue"
  ) => {
    setStatusFilter(status);
    if (status === "all") {
      setFilteredInvoices(allInvoices);
    } else {
      setFilteredInvoices(
        allInvoices.filter((inv) => inv.status === status)
      );
    }
  };

  const handleCreateInvoice = (invoiceData: any) => {
    const newInvoice: Invoice = {
      id: String(allInvoices.length + 1),
      invoiceNumber: `INV-2025-${String(allInvoices.length + 1).padStart(3, "0")}`,
      ...invoiceData,
    };

    const updatedInvoices = [...allInvoices, newInvoice];
    setAllInvoices(updatedInvoices);
    setFilteredInvoices(updatedInvoices);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: "bg-green-500/10 text-green-500 border-green-500/20",
      pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      overdue: "bg-red-500/10 text-red-500 border-red-500/20",
    };

    const labels = {
      paid: "Pagada",
      pending: "Pendiente",
      overdue: "Vencida",
    };

    return (
      <span
        className={`px-2 py-1 rounded-md text-xs font-medium border ${
          styles[status as keyof typeof styles]
        }`}
      >
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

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

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
            Facturación
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Gestiona tus facturas y pagos
          </p>
        </div>
        <Button
          variant="primary"
          className="flex items-center gap-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4" />
          Nueva Factura
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Facturado"
          value={formatCurrency(totalAmount)}
          icon={DollarSign}
          color="var(--color-primary)"
        />
        <StatCard
          title="Pagadas"
          value={formatCurrency(paidAmount)}
          icon={CheckCircle}
          color="var(--color-success)"
        />
        <StatCard
          title="Pendientes"
          value={formatCurrency(pendingAmount)}
          icon={Clock}
          color="var(--color-warning)"
        />
        <StatCard
          title="Vencidas"
          value={formatCurrency(overdueAmount)}
          icon={AlertCircle}
          color="var(--color-danger)"
        />
      </div>

      {/* Filtros y búsqueda */}
      <div className="flex gap-4 items-center">
        {/* Búsqueda - ocupa todo el espacio disponible */}
        <div className="flex-1">
          <SearchBar
            placeholder="Buscar por número o cliente..."
            onSearch={handleSearch}
          />
        </div>

        {/* Filtros - ancho fijo */}
        <div className="flex gap-2 shrink-0">
          <Button
            variant={statusFilter === "all" ? "primary" : "ghost"}
            size="sm"
            onClick={() => handleStatusFilter("all")}
          >
            Todas
          </Button>
          <Button
            variant={statusFilter === "paid" ? "primary" : "ghost"}
            size="sm"
            onClick={() => handleStatusFilter("paid")}
          >
            Pagadas
          </Button>
          <Button
            variant={statusFilter === "pending" ? "primary" : "ghost"}
            size="sm"
            onClick={() => handleStatusFilter("pending")}
          >
            Pendientes
          </Button>
          <Button
            variant={statusFilter === "overdue" ? "primary" : "ghost"}
            size="sm"
            onClick={() => handleStatusFilter("overdue")}
          >
            Vencidas
          </Button>
        </div>
      </div>

      {/* Tabla de facturas */}
      <Card variant="surface1">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[var(--color-surface-2)] border-b border-[var(--color-border)]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  N° Factura
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Vencimiento
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Monto
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                      <span className="text-sm font-medium text-[var(--color-text-primary)]">
                        {invoice.invoiceNumber}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-[var(--color-text-primary)]">
                      {invoice.customer}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {formatDate(invoice.date)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {formatDate(invoice.dueDate)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {formatCurrency(invoice.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(invoice.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Ver detalles"
                        className="h-8 w-8"
                        onClick={() => setSelectedInvoice(invoice)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Descargar PDF"
                        className="h-8 w-8"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredInvoices.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-3" />
              <p className="text-[var(--color-text-muted)]">
                No se encontraron facturas
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Resumen inferior */}
      <Card variant="surface2" padding="md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[var(--color-text-muted)]">
              Total de facturas: <span className="font-semibold">{filteredInvoices.length}</span>
            </p>
          </div>
          <Button variant="ghost" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exportar todas
          </Button>
        </div>
      </Card>

      {/* Modales */}
      <InvoiceDetailModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
      />

      {showCreateModal && (
        <CreateInvoiceModal
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateInvoice}
        />
      )}
    </div>
  );
};
