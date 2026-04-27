import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/lib/ordersStore";

export const Route = createFileRoute("/orders")({ component: Orders });

const statusColors: Record<string, string> = {
  "Ready": "bg-success text-success-foreground",
  "Out for Delivery": "bg-route text-route-foreground",
  "Picked Up": "bg-warning text-warning-foreground",
  "Completed": "bg-muted text-muted-foreground",
  "Pending": "bg-secondary text-secondary-foreground",
  "In Cleaning": "bg-info text-info-foreground",
};

function Orders() {
  const { orders } = useOrders();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const statuses = ["All", "Pending", "Picked Up", "In Cleaning", "Ready", "Out for Delivery", "Completed"];

  const filtered = orders.filter((o) => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || o.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Manage all shoe cleaning jobs</p>
          <h1 className="font-display text-4xl font-black">Orders</h1>
        </div>
        <Button className="signature-sheen rounded-lg shadow-lift" onClick={() => (document.querySelector("[data-new-order]") as HTMLButtonElement)?.click()}>+ New Order</Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search by name or order ID…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold transition ${filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                {["Order", "Customer", "Phone", "Shoe / Service", "Status", "Staff", "ETA", "Amount", "Date"].map((h) => (
                  <th key={h} className="px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((o) => (
                <tr key={o.id} className="transition hover:bg-muted/60">
                  <td className="px-5 py-4 font-bold">{o.id}</td>
                  <td className="px-5 py-4">{o.customer}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.phone}</td>
                  <td className="px-5 py-4"><p className="font-semibold">{o.shoe}</p><p className="text-xs text-muted-foreground">{o.service}</p></td>
                  <td className="px-5 py-4"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${statusColors[o.status] ?? "bg-muted"}`}>{o.status}</span></td>
                  <td className="px-5 py-4">{o.staff}</td>
                  <td className="px-5 py-4">{o.eta}</td>
                  <td className="px-5 py-4 font-bold">{o.amount}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.date}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-5 py-10 text-center text-muted-foreground">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
