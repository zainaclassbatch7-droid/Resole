import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
  Shirt,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/")({
  component: Index,
});

const stats = [
  { label: "Today Revenue", value: "₹42,850", change: "+18%", icon: CreditCard, tone: "bg-revenue text-revenue-foreground" },
  { label: "Active Orders", value: "86", change: "21 urgent", icon: Shirt, tone: "bg-primary text-primary-foreground" },
  { label: "Avg ETA", value: "32h", change: "4h faster", icon: CalendarClock, tone: "bg-warning text-warning-foreground" },
  { label: "Retention", value: "68%", change: "+9%", icon: Sparkles, tone: "bg-route text-route-foreground" },
];

const orders = [
  { id: "SO-1029", customer: "Aarav Mehta", shoe: "Leather boots", service: "Restoration", status: "In Cleaning", staff: "Maya", amount: "₹2,450", eta: "Tomorrow" },
  { id: "SO-1028", customer: "Neha Rao", shoe: "White sneakers", service: "Deep clean", status: "Picked Up", staff: "Imran", amount: "₹1,120", eta: "36 hours" },
  { id: "SO-1027", customer: "Rohan Das", shoe: "Suede loafers", service: "Waterproofing", status: "Ready", staff: "Kia", amount: "₹1,780", eta: "Today" },
  { id: "SO-1026", customer: "Priya Nair", shoe: "Running shoes", service: "Basic clean", status: "Out for Delivery", staff: "Dev", amount: "₹840", eta: "42 min" },
];

const revenueData = [
  { day: "Mon", revenue: 18000, orders: 28 },
  { day: "Tue", revenue: 24500, orders: 36 },
  { day: "Wed", revenue: 22100, orders: 31 },
  { day: "Thu", revenue: 30600, orders: 42 },
  { day: "Fri", revenue: 42850, orders: 51 },
  { day: "Sat", revenue: 39100, orders: 47 },
];

const serviceMix = [
  { name: "Deep Clean", value: 42, color: "var(--chart-1)" },
  { name: "Restoration", value: 28, color: "var(--chart-2)" },
  { name: "Basic", value: 19, color: "var(--chart-3)" },
  { name: "Add-ons", value: 11, color: "var(--chart-4)" },
];

const staff = [
  { name: "Maya", role: "Cleaning Lead", handled: 32, speed: "28h avg" },
  { name: "Imran", role: "Pickup Ops", handled: 29, speed: "14 pickups" },
  { name: "Kia", role: "Restoration", handled: 18, speed: "4.9 rating" },
];

const statuses = ["Pending", "Picked Up", "In Cleaning", "Ready", "Out for Delivery", "Completed"];

function Index() {
  return (
    <section className="min-w-0 flex-1 p-4 sm:p-6 xl:p-8">
          <header className="mb-6">
            <p className="text-sm font-semibold text-muted-foreground">Shoe cleaning command center</p>
            <h1 className="font-display text-3xl font-black leading-tight sm:text-5xl">Operations Dashboard</h1>
          </header>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
            {stats.map((stat) => (
              <article key={stat.label} className="rounded-2xl border bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="mt-3 font-display text-3xl font-black">{stat.value}</p>
                  </div>
                  <div className={`flex size-11 items-center justify-center rounded-xl ${stat.tone}`}>
                    <stat.icon className="size-5" />
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">{stat.change}</p>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_0.95fr]">
            <article className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-black">Revenue & Orders</h2>
                  <p className="text-sm text-muted-foreground">Daily, weekly, and monthly analytics foundation</p>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">This week</span>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsAreaChart data={revenueData} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.34} />
                        <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="var(--chart-1)" fill="url(#revenueFill)" strokeWidth={3} />
                    <Bar dataKey="orders" fill="var(--chart-2)" radius={[5, 5, 0, 0]} />
                  </RechartsAreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="rounded-2xl border bg-card p-5 shadow-soft">
              <h2 className="font-display text-2xl font-black">Popular Services</h2>
              <p className="text-sm text-muted-foreground">Service mix by order volume</p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={serviceMix} innerRadius={58} outerRadius={92} paddingAngle={4} dataKey="value">
                      {serviceMix.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {serviceMix.map((item) => (
                  <div key={item.name} className="rounded-lg bg-muted p-3 text-sm">
                    <p className="font-bold">{item.name}</p>
                    <p className="text-muted-foreground">{item.value}%</p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="mt-6 grid gap-6 2xl:grid-cols-[1.4fr_0.8fr]">
            <article className="overflow-hidden rounded-2xl border bg-card shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
                <div>
                  <h2 className="font-display text-2xl font-black">Live Order Management</h2>
                  <p className="text-sm text-muted-foreground">Order ID, status flow, staff assignment, ETA, and payment value</p>
                </div>
                <Button variant="outline" className="rounded-lg bg-card">Export</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-muted text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3">Order</th>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">Shoe / Service</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Staff</th>
                      <th className="px-5 py-3">ETA</th>
                      <th className="px-5 py-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders.map((order) => (
                      <tr key={order.id} className="transition hover:bg-muted/70">
                        <td className="px-5 py-4 font-bold">{order.id}</td>
                        <td className="px-5 py-4">{order.customer}</td>
                        <td className="px-5 py-4">
                          <p className="font-semibold">{order.shoe}</p>
                          <p className="text-xs text-muted-foreground">{order.service}</p>
                        </td>
                        <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                        <td className="px-5 py-4">{order.staff}</td>
                        <td className="px-5 py-4">{order.eta}</td>
                        <td className="px-5 py-4 text-right font-bold">{order.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <aside className="space-y-6">
              <article className="rounded-2xl border bg-card p-5 shadow-soft">
                <h2 className="font-display text-2xl font-black">Status Pipeline</h2>
                <div className="mt-5 space-y-3">
                  {statuses.map((status, index) => (
                    <div key={status} className="flex items-center gap-3">
                      <div className={`flex size-8 items-center justify-center rounded-full ${index < 4 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                        {index < 4 ? <CheckCircle2 className="size-4" /> : index + 1}
                      </div>
                      <div className="h-2 flex-1 rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (index + 1) * 16)}%` }} />
                      </div>
                      <p className="w-28 text-xs font-bold">{status}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl border bg-card p-5 shadow-soft">
                <h2 className="font-display text-2xl font-black">Pricing Calculator</h2>
                <div className="mt-4 space-y-3 text-sm">
                  <PricingRow label="Deep clean base" value="₹899" />
                  <PricingRow label="Leather add-on" value="₹450" />
                  <PricingRow label="Distance fee · 8.4 km" value="₹210" />
                  <PricingRow label="Promo discount" value="-₹120" />
                  <div className="rounded-xl bg-primary p-4 text-primary-foreground">
                    <p className="text-xs opacity-80">Estimated total</p>
                    <p className="font-display text-3xl font-black">₹1,439</p>
                    <p className="mt-1 text-xs opacity-85">Delivery ETA: 36–42 hours</p>
                  </div>
                </div>
              </article>
            </aside>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-3">
            <FeatureCard icon={MapPin} title="Pickup & Delivery" text="Assign riders, track pickup scheduled, picked up, out for delivery, and ETA states." />
            <FeatureCard icon={ShieldCheck} title="Role Access" text="Admin, staff, and customer areas are modelled for secure role-based project expansion." />
            <FeatureCard icon={CreditCard} title="Payments & Invoices" text="Supports COD, UPI/card/wallet concepts and invoice generation flow for later integration." />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <article className="rounded-2xl border bg-card p-5 shadow-soft">
              <h2 className="font-display text-2xl font-black">Staff Performance</h2>
              <div className="mt-4 space-y-3">
                {staff.map((person) => (
                  <div key={person.name} className="flex items-center justify-between rounded-xl bg-muted p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-accent font-black text-accent-foreground">{person.name[0]}</div>
                      <div>
                        <p className="font-bold">{person.name}</p>
                        <p className="text-xs text-muted-foreground">{person.role}</p>
                      </div>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-black">{person.handled}</p>
                      <p className="text-xs text-muted-foreground">{person.speed}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border bg-card p-5 shadow-soft">
              <h2 className="font-display text-2xl font-black">Project Modules</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "Customer portal & history",
                  "Before/after image uploads",
                  "SMS/email notification triggers",
                  "Reviews and feedback analysis",
                  "Inventory low-stock alerts",
                  "Business settings and tax rules",
                ].map((module) => (
                  <div key={module} className="flex items-center gap-3 rounded-xl border bg-background p-3">
                    <CheckCircle2 className="size-4 text-success" />
                    <span className="text-sm font-semibold">{module}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>
    </section>
  );
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "Ready"
      ? "bg-success text-success-foreground"
      : status === "Out for Delivery"
        ? "bg-route text-route-foreground"
        : status === "Picked Up"
          ? "bg-warning text-warning-foreground"
          : "bg-info text-info-foreground";

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${tone}`}>{status}</span>;
}

function PricingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="rounded-2xl border bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
        <Icon className="size-5" />
      </div>
      <h2 className="font-display text-xl font-black">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </article>
  );
}