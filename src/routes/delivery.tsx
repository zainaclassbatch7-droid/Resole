import { createFileRoute } from "@tanstack/react-router";
import { Truck, MapPin, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/delivery")({ component: Delivery });

const riders = [
  { name: "Dev Kumar", phone: "98001 11111", active: 3, completed: 12, zone: "North Mumbai", status: "On Route" },
  { name: "Ravi Patil", phone: "97002 22222", active: 2, completed: 9, zone: "South Mumbai", status: "On Route" },
  { name: "Suresh Yadav", phone: "96003 33333", active: 0, completed: 7, zone: "Thane", status: "Available" },
  { name: "Mohan Verma", phone: "95004 44444", active: 1, completed: 5, zone: "Navi Mumbai", status: "On Route" },
];

const deliveries = [
  { id: "DL-201", order: "SO-1026", customer: "Priya Nair", address: "14, Linking Rd, Bandra West", rider: "Dev Kumar", status: "Out for Delivery", eta: "42 min", distance: "3.2 km" },
  { id: "DL-200", order: "SO-1024", customer: "Divya Sharma", address: "7, Marine Lines, South Mumbai", rider: "Ravi Patil", status: "Delivered", eta: "Done", distance: "6.8 km" },
  { id: "DL-199", order: "SO-1025", customer: "Karan Singh", address: "22, Andheri East", rider: "Dev Kumar", status: "Delivered", eta: "Done", distance: "4.1 km" },
  { id: "DL-198", order: "SO-1028", customer: "Neha Rao", address: "5, Powai Lake View", rider: "Mohan Verma", status: "Pickup Scheduled", eta: "1.5 hrs", distance: "8.4 km" },
  { id: "DL-197", order: "SO-1022", customer: "Sneha Pillai", address: "9, Thane West", rider: "Ravi Patil", status: "Pickup Scheduled", eta: "2 hrs", distance: "11.2 km" },
];

const statusColor: Record<string, string> = {
  "Out for Delivery": "bg-route text-route-foreground",
  "Delivered": "bg-success text-success-foreground",
  "Pickup Scheduled": "bg-warning text-warning-foreground",
};

function Delivery() {
  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-muted-foreground">Pickup & drop management</p>
        <h1 className="font-display text-4xl font-black">Delivery</h1>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Active Deliveries", value: "6", icon: Truck, tone: "bg-route text-route-foreground" },
          { label: "Completed Today", value: "14", icon: CheckCircle2, tone: "bg-success text-success-foreground" },
          { label: "Avg Delivery Time", value: "38 min", icon: Clock, tone: "bg-warning text-warning-foreground" },
          { label: "Coverage Zones", value: "4", icon: MapPin, tone: "bg-primary text-primary-foreground" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-start justify-between">
              <div><p className="text-sm text-muted-foreground">{s.label}</p><p className="mt-2 font-display text-3xl font-black">{s.value}</p></div>
              <div className={`flex size-11 items-center justify-center rounded-xl ${s.tone}`}><s.icon className="size-5" /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h2 className="font-display text-2xl font-black mb-4">Riders</h2>
          <div className="space-y-3">
            {riders.map((r) => (
              <div key={r.name} className="flex items-center justify-between rounded-xl bg-muted p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-accent font-black text-accent-foreground">{r.name[0]}</div>
                  <div>
                    <p className="font-bold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.zone} · {r.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`rounded-full px-2 py-1 text-xs font-black ${r.status === "On Route" ? "bg-route text-route-foreground" : "bg-success text-success-foreground"}`}>{r.status}</span>
                  <p className="mt-1 text-xs text-muted-foreground">{r.active} active · {r.completed} done</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
          <div className="border-b p-5">
            <h2 className="font-display text-2xl font-black">Live Deliveries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm text-left">
              <thead className="bg-muted text-xs uppercase text-muted-foreground">
                <tr>
                  {["ID", "Order", "Customer", "Address", "Rider", "ETA", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {deliveries.map((d) => (
                  <tr key={d.id} className="hover:bg-muted/60 transition">
                    <td className="px-4 py-3 font-bold">{d.id}</td>
                    <td className="px-4 py-3">{d.order}</td>
                    <td className="px-4 py-3">{d.customer}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{d.address}</td>
                    <td className="px-4 py-3">{d.rider}</td>
                    <td className="px-4 py-3">{d.eta}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-black ${statusColor[d.status] ?? "bg-muted"}`}>{d.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
