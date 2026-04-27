import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Star } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/customers")({ component: Customers });

const customers = [
  { id: "C-001", name: "Aarav Mehta", phone: "98201 11234", email: "aarav@email.com", orders: 8, spent: "₹14,200", rating: 4.8, lastOrder: "2024-07-12", status: "VIP" },
  { id: "C-002", name: "Neha Rao", phone: "91234 56789", email: "neha@email.com", orders: 5, spent: "₹7,800", rating: 4.5, lastOrder: "2024-07-12", status: "Regular" },
  { id: "C-003", name: "Rohan Das", phone: "99887 76655", email: "rohan@email.com", orders: 12, spent: "₹22,400", rating: 4.9, lastOrder: "2024-07-11", status: "VIP" },
  { id: "C-004", name: "Priya Nair", phone: "87654 32100", email: "priya@email.com", orders: 3, spent: "₹3,200", rating: 4.2, lastOrder: "2024-07-11", status: "New" },
  { id: "C-005", name: "Karan Singh", phone: "90001 23456", email: "karan@email.com", orders: 6, spent: "₹9,100", rating: 4.6, lastOrder: "2024-07-10", status: "Regular" },
  { id: "C-006", name: "Divya Sharma", phone: "98765 43210", email: "divya@email.com", orders: 15, spent: "₹31,500", rating: 5.0, lastOrder: "2024-07-10", status: "VIP" },
  { id: "C-007", name: "Amit Joshi", phone: "91111 22333", email: "amit@email.com", orders: 1, spent: "₹600", rating: 0, lastOrder: "2024-07-13", status: "New" },
  { id: "C-008", name: "Sneha Pillai", phone: "92222 33444", email: "sneha@email.com", orders: 4, spent: "₹5,600", rating: 4.3, lastOrder: "2024-07-09", status: "Regular" },
];

const statusColor: Record<string, string> = {
  VIP: "bg-warning text-warning-foreground",
  Regular: "bg-info text-info-foreground",
  New: "bg-success text-success-foreground",
};

function Customers() {
  const [search, setSearch] = useState("");
  const filtered = customers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">All registered customers</p>
          <h1 className="font-display text-4xl font-black">Customers</h1>
        </div>
        <div className="flex gap-3 text-sm font-bold">
          <span className="rounded-xl bg-warning/20 px-4 py-2 text-warning-foreground">VIP: {customers.filter(c => c.status === "VIP").length}</span>
          <span className="rounded-xl bg-info/20 px-4 py-2 text-info-foreground">Regular: {customers.filter(c => c.status === "Regular").length}</span>
          <span className="rounded-xl bg-success/20 px-4 py-2 text-success-foreground">New: {customers.filter(c => c.status === "New").length}</span>
        </div>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search by name or phone…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((c) => (
          <div key={c.id} className="rounded-2xl border bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
            <div className="flex items-start justify-between">
              <div className="flex size-12 items-center justify-center rounded-xl bg-accent font-black text-accent-foreground text-lg">{c.name[0]}</div>
              <span className={`rounded-full px-3 py-1 text-xs font-black ${statusColor[c.status]}`}>{c.status}</span>
            </div>
            <p className="mt-3 font-display text-lg font-black">{c.name}</p>
            <p className="text-sm text-muted-foreground">{c.phone}</p>
            <p className="text-xs text-muted-foreground">{c.email}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg bg-muted p-2"><p className="font-black">{c.orders}</p><p className="text-xs text-muted-foreground">Orders</p></div>
              <div className="rounded-lg bg-muted p-2"><p className="font-black">{c.spent}</p><p className="text-xs text-muted-foreground">Spent</p></div>
              <div className="rounded-lg bg-muted p-2 flex flex-col items-center justify-center">
                <p className="font-black flex items-center gap-1">{c.rating > 0 ? c.rating : "—"} {c.rating > 0 && <Star className="size-3 fill-warning text-warning" />}</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Last order: {c.lastOrder}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
