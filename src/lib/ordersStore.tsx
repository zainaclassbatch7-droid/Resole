import { createContext, useContext, useState, type ReactNode } from "react";

export type Order = {
  id: string;
  customer: string;
  phone: string;
  shoe: string;
  service: string;
  status: string;
  staff: string;
  amount: string;
  eta: string;
  date: string;
};

const initialOrders: Order[] = [
  { id: "SO-1029", customer: "Aarav Mehta", phone: "98201 11234", shoe: "Leather boots", service: "Restoration", status: "In Cleaning", staff: "Maya", amount: "₹2,450", eta: "Tomorrow", date: "2024-07-12" },
  { id: "SO-1028", customer: "Neha Rao", phone: "91234 56789", shoe: "White sneakers", service: "Deep clean", status: "Picked Up", staff: "Imran", amount: "₹1,120", eta: "36 hours", date: "2024-07-12" },
  { id: "SO-1027", customer: "Rohan Das", phone: "99887 76655", shoe: "Suede loafers", service: "Waterproofing", status: "Ready", staff: "Kia", amount: "₹1,780", eta: "Today", date: "2024-07-11" },
  { id: "SO-1026", customer: "Priya Nair", phone: "87654 32100", shoe: "Running shoes", service: "Basic clean", status: "Out for Delivery", staff: "Dev", amount: "₹840", eta: "42 min", date: "2024-07-11" },
  { id: "SO-1025", customer: "Karan Singh", phone: "90001 23456", shoe: "Canvas sneakers", service: "Deep clean", status: "Completed", staff: "Maya", amount: "₹950", eta: "Done", date: "2024-07-10" },
  { id: "SO-1024", customer: "Divya Sharma", phone: "98765 43210", shoe: "Heels", service: "Restoration", status: "Completed", staff: "Kia", amount: "₹3,200", eta: "Done", date: "2024-07-10" },
  { id: "SO-1023", customer: "Amit Joshi", phone: "91111 22333", shoe: "Formal shoes", service: "Basic clean", status: "Pending", staff: "—", amount: "₹600", eta: "Pending", date: "2024-07-13" },
  { id: "SO-1022", customer: "Sneha Pillai", phone: "92222 33444", shoe: "Boots", service: "Waterproofing", status: "Pending", staff: "—", amount: "₹1,400", eta: "Pending", date: "2024-07-13" },
];

export const servicePrices: Record<string, number> = {
  "Basic Clean": 599,
  "Deep Clean": 899,
  "Waterproofing": 1199,
  "Restoration": 2499,
  "Sole Replacement": 1799,
  "Leather Conditioning": 699,
};

export const serviceETA: Record<string, string> = {
  "Basic Clean": "12–18 hrs",
  "Deep Clean": "24–36 hrs",
  "Waterproofing": "24 hrs",
  "Restoration": "48–72 hrs",
  "Sole Replacement": "48 hrs",
  "Leather Conditioning": "12 hrs",
};

type OrdersContextType = {
  orders: Order[];
  addOrder: (order: Order) => void;
};

const OrdersContext = createContext<OrdersContextType | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  function addOrder(order: Order) {
    setOrders((prev) => [order, ...prev]);
  }
  return <OrdersContext.Provider value={{ orders, addOrder }}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
