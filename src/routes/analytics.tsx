import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/analytics")({ component: Analytics });

const weekly = [
  { day: "Mon", revenue: 18000, orders: 28 },
  { day: "Tue", revenue: 24500, orders: 36 },
  { day: "Wed", revenue: 22100, orders: 31 },
  { day: "Thu", revenue: 30600, orders: 42 },
  { day: "Fri", revenue: 42850, orders: 51 },
  { day: "Sat", revenue: 39100, orders: 47 },
  { day: "Sun", revenue: 28400, orders: 38 },
];

const monthly = [
  { month: "Jan", revenue: 310000 }, { month: "Feb", revenue: 280000 },
  { month: "Mar", revenue: 340000 }, { month: "Apr", revenue: 390000 },
  { month: "May", revenue: 420000 }, { month: "Jun", revenue: 460000 },
  { month: "Jul", revenue: 205900 },
];

const serviceMix = [
  { name: "Deep Clean", value: 42, color: "var(--chart-1)" },
  { name: "Restoration", value: 28, color: "var(--chart-2)" },
  { name: "Basic", value: 19, color: "var(--chart-3)" },
  { name: "Add-ons", value: 11, color: "var(--chart-4)" },
];

const topCustomers = [
  { name: "Divya Sharma", orders: 15, spent: "₹31,500" },
  { name: "Rohan Das", orders: 12, spent: "₹22,400" },
  { name: "Aarav Mehta", orders: 8, spent: "₹14,200" },
  { name: "Karan Singh", orders: 6, spent: "₹9,100" },
  { name: "Neha Rao", orders: 5, spent: "₹7,800" },
];

function Analytics() {
  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-muted-foreground">Business performance overview</p>
        <h1 className="font-display text-4xl font-black">Analytics</h1>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Revenue (Jul)", value: "₹2,05,900", change: "+18% vs Jun" },
          { label: "Total Orders (Jul)", value: "273", change: "+12% vs Jun" },
          { label: "Avg Order Value", value: "₹1,240", change: "+5% vs Jun" },
          { label: "Customer Retention", value: "68%", change: "+9% vs Jun" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border bg-card p-5 shadow-soft">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-black">{s.value}</p>
            <p className="mt-2 text-sm font-semibold text-primary">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h2 className="font-display text-2xl font-black">Weekly Revenue & Orders</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weekly} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.34} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="var(--chart-1)" fill="url(#revFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h2 className="font-display text-2xl font-black">Service Mix</h2>
          <div className="mt-2 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={serviceMix} innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {serviceMix.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {serviceMix.map((s) => (
              <div key={s.name} className="rounded-lg bg-muted p-2 text-sm">
                <p className="font-bold">{s.name}</p>
                <p className="text-muted-foreground">{s.value}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h2 className="font-display text-2xl font-black">Monthly Revenue</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="revenue" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h2 className="font-display text-2xl font-black mb-4">Top Customers</h2>
          <div className="space-y-3">
            {topCustomers.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-black text-muted-foreground text-sm w-5">#{i + 1}</span>
                  <div className="flex size-8 items-center justify-center rounded-lg bg-accent font-black text-accent-foreground text-sm">{c.name[0]}</div>
                  <p className="font-semibold text-sm">{c.name}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-black">{c.spent}</p>
                  <p className="text-xs text-muted-foreground">{c.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
