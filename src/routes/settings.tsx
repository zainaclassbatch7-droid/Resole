import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/settings")({ component: Settings });

function Settings() {
  const [biz, setBiz] = useState({ name: "Resole Shoe Cleaning", phone: "98000 00001", email: "hello@resole.in", address: "12, Linking Road, Bandra West, Mumbai - 400050", gst: "27AABCU9603R1ZX" });
  const [saved, setSaved] = useState(false);

  function save() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-muted-foreground">Business configuration</p>
        <h1 className="font-display text-4xl font-black">Settings</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6 shadow-soft">
          <h2 className="font-display text-2xl font-black mb-5">Business Info</h2>
          <div className="space-y-4">
            {[
              { label: "Business Name", key: "name" },
              { label: "Phone", key: "phone" },
              { label: "Email", key: "email" },
              { label: "Address", key: "address" },
              { label: "GST Number", key: "gst" },
            ].map(({ label, key }) => (
              <div key={key} className="space-y-1">
                <Label>{label}</Label>
                <Input value={biz[key as keyof typeof biz]} onChange={(e) => setBiz({ ...biz, [key]: e.target.value })} />
              </div>
            ))}
            <Button onClick={save} className="signature-sheen w-full mt-2">
              {saved ? "✓ Saved!" : "Save Changes"}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="font-display text-2xl font-black mb-4">Staff Roles</h2>
            <div className="space-y-3">
              {[
                { role: "Admin", desc: "Full access to all modules", count: 1 },
                { role: "Cleaning Staff", desc: "Orders, status updates", count: 3 },
                { role: "Delivery Rider", desc: "Delivery & pickup tasks", count: 4 },
                { role: "Customer Support", desc: "Customer & review access", count: 2 },
              ].map((r) => (
                <div key={r.role} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3">
                  <div><p className="font-bold">{r.role}</p><p className="text-xs text-muted-foreground">{r.desc}</p></div>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-black text-primary-foreground">{r.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="font-display text-2xl font-black mb-4">Notifications</h2>
            <div className="space-y-3">
              {[
                "Order status updates via SMS",
                "New order alerts to staff",
                "Delivery completion confirmation",
                "Weekly revenue report email",
                "Low inventory alerts",
              ].map((n) => (
                <div key={n} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm">
                  <span>{n}</span>
                  <span className="rounded-full bg-success px-2 py-1 text-xs font-black text-success-foreground">ON</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
