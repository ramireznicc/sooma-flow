// src/data/invoices.ts
export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customer: string;
  date: string;
  dueDate: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  items: {
    description: string;
    quantity: number;
    price: number;
  }[];
}

export const invoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2025-001",
    customerId: "cst-001",
    customer: "RR Distribuciones",
    date: "2025-01-15",
    dueDate: "2025-02-15",
    amount: 125000,
    status: "paid",
    items: [
      { description: "Laptop Dell XPS 15", quantity: 2, price: 62500 },
    ],
  },
  {
    id: "2",
    invoiceNumber: "INV-2025-002",
    customerId: "cst-027",
    customer: "Electrónica Futuro SA",
    date: "2025-01-20",
    dueDate: "2025-02-20",
    amount: 89500,
    status: "pending",
    items: [
      { description: "Teclado Mecánico RGB", quantity: 10, price: 8950 },
    ],
  },
  {
    id: "3",
    invoiceNumber: "INV-2025-003",
    customerId: "cst-005",
    customer: "Comercial del Norte SA",
    date: "2024-12-28",
    dueDate: "2025-01-28",
    amount: 245000,
    status: "overdue",
    items: [
      { description: "Servidor Dell PowerEdge", quantity: 1, price: 245000 },
    ],
  },
  {
    id: "4",
    invoiceNumber: "INV-2025-004",
    customerId: "cst-007",
    customer: "La Esquina SRL",
    date: "2025-01-22",
    dueDate: "2025-02-22",
    amount: 67800,
    status: "pending",
    items: [
      { description: "Silla Ergonómica", quantity: 6, price: 11300 },
    ],
  },
  {
    id: "5",
    invoiceNumber: "INV-2025-005",
    customerId: "cst-047",
    customer: "Imprenta Gráfica Rápida",
    date: "2025-01-18",
    dueDate: "2025-02-18",
    amount: 198000,
    status: "paid",
    items: [
      { description: "Router Cisco", quantity: 4, price: 49500 },
    ],
  },
  {
    id: "6",
    invoiceNumber: "INV-2025-006",
    customerId: "cst-023",
    customer: "Farmacia Salud Total",
    date: "2024-12-15",
    dueDate: "2025-01-15",
    amount: 156000,
    status: "overdue",
    items: [
      { description: "Licencia Office 365", quantity: 20, price: 7800 },
    ],
  },
  {
    id: "7",
    invoiceNumber: "INV-2025-007",
    customerId: "cst-019",
    customer: "Bazar Todo Hogar",
    date: "2025-01-25",
    dueDate: "2025-02-25",
    amount: 342000,
    status: "pending",
    items: [
      { description: "Sistema de Cámaras", quantity: 1, price: 342000 },
    ],
  },
  {
    id: "8",
    invoiceNumber: "INV-2025-008",
    customerId: "cst-049",
    customer: "Veterinaria Mascota Feliz",
    date: "2025-01-10",
    dueDate: "2025-02-10",
    amount: 89000,
    status: "paid",
    items: [
      { description: "Tablet Samsung", quantity: 5, price: 17800 },
    ],
  },
];
