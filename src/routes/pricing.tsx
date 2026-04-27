import { createFileRoute } from "@tanstack/react-router";
import { WalletCards, MapPin } from "lucide-react";

export const Route = createFileRoute("/pricing")({ component: Pricing });

const services = [
  { name: "Basic Clean", desc: "Surface dirt removal, brush clean", price: 599, time: "12–18 hrs", popular: false },
  { name: "Deep Clean", desc: "Full soak, scrub, deodorize", price: 899, time: "24–36 hrs", popular: true },
  { name: "Waterproofing", desc: "Nano-coat protection spray", price: 1199, time: "24 hrs", popular: false },
  { name: "Restoration", desc: "Color restore, sole repair, polish", price: 2499, time: "48–72 hrs", popular: false },
  { name: "Sole Replacement", desc: "Full outsole swap", price: 1799, time: "48 hrs", popular: false },
  { name: "Leather Conditioning", desc: "Deep moisturize & shine", price: 699, time: "12 hrs", popular: false },
];

const addons = [
  { name: "Leather add-on", price: 450 },
  { name: "Suede protection", price: 350 },
  { name: "Odor treatment", price: 200 },
  { name: "Express (same day)", price: 500 },
  { name: "Before/after photos", price: 100 },
];

const zones = [
  { zone: "0–5 km", fee: "₹0", label: "Free" },
  { zone: "5–10 km", fee: "₹80", label: "Standard" },
  { zone: "10–20 km", fee: "₹150", label: "Extended" },
  { zone: "20+ km", fee: "₹250", label: "Outstation" },
];

function Pricing() {
  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-muted-foreground">Service rates & delivery fees</p>
        <h1 className="font-display text-4xl font-black">Pricing</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div>
          <h2 className="font-display text-2xl font-black mb-4">Services</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.name} className={`relative rounded-2xl border bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift ${s.popular ? "border-primary" : ""}`}>
                {s.popular && <span className="absolute -top-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-black text-primary-foreground">Most Popular</span>}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display text-lg font-black">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <p className="font-display text-2xl font-black text-primary">₹{s.price}</p>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">⏱ Turnaround: {s.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h2 className="font-display text-2xl font-black mb-4">Add-ons</h2>
            <div className="space-y-2">
              {addons.map((a) => (
                <div key={a.name} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm">
                  <span>{a.name}</span>
                  <span className="font-black">+₹{a.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h2 className="font-display text-2xl font-black mb-1 flex items-center gap-2"><MapPin className="size-5" /> Delivery Zones</h2>
            <p className="text-sm text-muted-foreground mb-4">Pickup & drop fees by distance</p>
            <div className="space-y-2">
              {zones.map((z) => (
                <div key={z.zone} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm">
                  <div><p className="font-bold">{z.label}</p><p className="text-xs text-muted-foreground">{z.zone}</p></div>
                  <span className="font-black text-primary">{z.fee}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
