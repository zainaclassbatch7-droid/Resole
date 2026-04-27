import { Outlet, Link, createRootRoute, useRouterState } from "@tanstack/react-router";
import {
  BarChart3, PackageCheck, Users, Truck, WalletCards,
  Star, Settings, Sparkles, PanelLeft, X, ChevronRight, Bell,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOrders, servicePrices, serviceETA } from "@/lib/ordersStore";

const navItems = [
  { label: "Dashboard", icon: BarChart3, to: "/" },
  { label: "Orders", icon: PackageCheck, to: "/orders" },
  { label: "Customers", icon: Users, to: "/customers" },
  { label: "Delivery", icon: Truck, to: "/delivery" },
  { label: "Pricing", icon: WalletCards, to: "/pricing" },
  { label: "Analytics", icon: BarChart3, to: "/analytics" },
  { label: "Reviews", icon: Star, to: "/reviews" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

function NavLinks({ onClose }: { onClose?: () => void }) {
  const { location } = useRouterState();
  return (
    <nav className="mt-8 space-y-1" aria-label="Navigation">
      {navItems.map((item) => {
        const active = item.to === "/" ? location.pathname === "/" : location.pathname.startsWith(item.to);
        return (
          <Link
            key={item.label}
            to={item.to}
            onClick={onClose}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition duration-200 hover:translate-x-1 hover:bg-sidebar-accent ${
              active ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lift" : "text-sidebar-foreground/80"
            }`}
          >
            <item.icon className="size-4" />
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-center gap-3 rounded-xl bg-sidebar-accent p-3">
        <div className="flex size-11 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-lift">
          <Sparkles className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-black">Resole</p>
          <p className="text-xs text-sidebar-foreground/70">Offline project suite</p>
        </div>
      </div>
      <NavLinks onClose={onClose} />
      <div className="mt-auto rounded-xl border border-sidebar-border bg-sidebar-accent p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-sidebar-foreground/55">Mode</p>
        <p className="mt-2 font-display text-xl font-black">100% Offline</p>
        <p className="mt-1 text-xs leading-5 text-sidebar-foreground/72">Sample data, local workflow, ready for demos.</p>
      </div>
    </div>
  );
}

const ADDON_PRICES: Record<string, number> = {
  leather: 450,
  suede: 350,
  express: 500,
  odor: 200,
};

const DELIVERY_FEES = [0, 80, 150, 250];

function NewOrderModal({ onClose }: { onClose: () => void }) {
  const { addOrder, orders } = useOrders();
  const [form, setForm] = useState({
    customer: "", phone: "", shoe: "", service: "Deep Clean",
    address: "", notes: "", distance: "0–5",
    leather: false, suede: false, express: false, odor: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const services = Object.keys(servicePrices);
  const distanceOptions = ["0–5", "5–10", "10–20", "20+"];

  const basePrice = servicePrices[form.service] ?? 0;
  const addonTotal = (form.leather ? ADDON_PRICES.leather : 0)
    + (form.suede ? ADDON_PRICES.suede : 0)
    + (form.express ? ADDON_PRICES.express : 0)
    + (form.odor ? ADDON_PRICES.odor : 0);
  const deliveryFee = DELIVERY_FEES[distanceOptions.indexOf(form.distance)] ?? 0;
  const total = basePrice + addonTotal + deliveryFee;
  const eta = form.express ? "Same day" : serviceETA[form.service] ?? "24–36 hrs";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0];
    const newId = `SO-${1030 + orders.length - 8}`;
    addOrder({
      id: newId,
      customer: form.customer,
      phone: form.phone,
      shoe: form.shoe,
      service: form.service,
      status: "Pending",
      staff: "—",
      amount: `₹${total.toLocaleString("en-IN")}`,
      eta,
      date: today,
    });
    setSubmitted(true);
    setTimeout(onClose, 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl rounded-2xl bg-card shadow-lift border overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-display text-2xl font-black">New Order</h2>
            <p className="text-sm text-muted-foreground">Fill details & get instant estimate</p>
          </div>
          <button onClick={onClose} className="flex size-9 items-center justify-center rounded-lg hover:bg-muted transition">
            <X className="size-4" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-success/20 text-success text-3xl">✓</div>
            <p className="font-display text-xl font-black">Order Created!</p>
            <p className="text-sm text-muted-foreground">Added to Orders with estimate ₹{total.toLocaleString("en-IN")}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Customer details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Customer Name *</Label>
                <Input required placeholder="e.g. Aarav Mehta" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label>Phone *</Label>
                <Input required placeholder="98000 00000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>

            {/* Shoe & service */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Shoe Type *</Label>
                <Input required placeholder="e.g. White sneakers" value={form.shoe} onChange={(e) => setForm({ ...form, shoe: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label>Service *</Label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                  {services.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Address & distance */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Pickup Address *</Label>
                <Input required placeholder="Full address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label>Distance from shop</Label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })}>
                  {distanceOptions.map((d, i) => <option key={d} value={d}>{d} km — ₹{DELIVERY_FEES[i]}</option>)}
                </select>
              </div>
            </div>

            {/* Add-ons */}
            <div className="space-y-2">
              <Label>Add-ons</Label>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { key: "leather", label: "Leather add-on", price: 450 },
                  { key: "suede", label: "Suede protection", price: 350 },
                  { key: "express", label: "Express (same day)", price: 500 },
                  { key: "odor", label: "Odor treatment", price: 200 },
                ] as const).map(({ key, label, price }) => (
                  <label key={key} className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm cursor-pointer transition ${
                    form[key] ? "border-primary bg-primary/10" : "border-input hover:bg-muted"
                  }`}>
                    <input type="checkbox" className="accent-primary" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
                    <span>{label}</span>
                    <span className="ml-auto font-bold text-muted-foreground">+₹{price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1">
              <Label>Notes</Label>
              <Input placeholder="Any special instructions…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>

            {/* Live estimate */}
            <div className="rounded-xl bg-primary p-4 text-primary-foreground">
              <p className="text-xs opacity-80 mb-2 font-semibold uppercase tracking-wide">Order Estimate</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span>{form.service}</span><span>₹{basePrice}</span></div>
                {form.leather && <div className="flex justify-between"><span>Leather add-on</span><span>+₹450</span></div>}
                {form.suede && <div className="flex justify-between"><span>Suede protection</span><span>+₹350</span></div>}
                {form.express && <div className="flex justify-between"><span>Express</span><span>+₹500</span></div>}
                {form.odor && <div className="flex justify-between"><span>Odor treatment</span><span>+₹200</span></div>}
                <div className="flex justify-between"><span>Delivery ({form.distance} km)</span><span>{deliveryFee === 0 ? "Free" : `+₹${deliveryFee}`}</span></div>
              </div>
              <div className="mt-3 flex items-end justify-between border-t border-primary-foreground/30 pt-3">
                <div>
                  <p className="text-xs opacity-80">Total</p>
                  <p className="font-display text-3xl font-black">₹{total.toLocaleString("en-IN")}</p>
                </div>
                <div className="text-right text-xs opacity-80">
                  <p>ETA: {eta}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <Button type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
              <Button type="submit" className="flex-1 signature-sheen">Confirm Order <ChevronRight className="size-4" /></Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <Link to="/" className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Go home</Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newOrderOpen, setNewOrderOpen] = useState(false);

  return (
    <div className="dashboard-field min-h-screen text-foreground">
      <div className="flex min-h-screen">

        {/* Desktop sidebar — always visible */}
        <aside className="hidden w-72 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex lg:flex-col">
          <SidebarContent />
        </aside>

        {/* Mobile sidebar overlay */}
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <aside className="absolute left-0 top-0 h-full w-72 bg-sidebar text-sidebar-foreground shadow-xl z-50">
              <div className="flex justify-end p-3">
                <button onClick={() => setMobileOpen(false)} className="flex size-8 items-center justify-center rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent">
                  <X className="size-4" />
                </button>
              </div>
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </aside>
          </div>
        )}

        {/* Main content */}
        <div className="min-w-0 flex-1 flex flex-col">
          {/* Top bar */}
          <header className="flex items-center justify-between border-b bg-card/80 backdrop-blur px-4 py-3 sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex size-9 items-center justify-center rounded-lg border bg-background lg:hidden"
                aria-label="Open menu"
              >
                <PanelLeft className="size-4" />
              </button>
              <span className="font-display font-black text-lg lg:hidden">Resole</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-lg bg-card shadow-soft">
                <Bell className="size-4" /> <span className="hidden sm:inline">Alerts</span>
              </Button>
              <Button size="sm" className="signature-sheen rounded-lg shadow-lift" data-new-order onClick={() => setNewOrderOpen(true)}>
                New Order <ChevronRight className="size-4" />
              </Button>
            </div>
          </header>

          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      {newOrderOpen && <NewOrderModal onClose={() => setNewOrderOpen(false)} />}
    </div>
  );
}
