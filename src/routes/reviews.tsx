import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({ component: Reviews });

const reviews = [
  { id: 1, customer: "Divya Sharma", order: "SO-1024", rating: 5, comment: "Absolutely amazing! My heels look brand new. The restoration work is top-notch.", date: "2024-07-10", service: "Restoration" },
  { id: 2, customer: "Rohan Das", order: "SO-1027", rating: 5, comment: "Suede loafers came back perfectly clean and waterproofed. Very happy!", date: "2024-07-11", service: "Waterproofing" },
  { id: 3, customer: "Aarav Mehta", order: "SO-1020", rating: 4, comment: "Great service, boots look much better. Delivery was slightly delayed but staff was helpful.", date: "2024-07-09", service: "Deep Clean" },
  { id: 4, customer: "Neha Rao", order: "SO-1018", rating: 5, comment: "White sneakers are sparkling clean! Will definitely use again.", date: "2024-07-08", service: "Deep Clean" },
  { id: 5, customer: "Karan Singh", order: "SO-1025", rating: 4, comment: "Good job on the canvas sneakers. Packaging was neat.", date: "2024-07-10", service: "Deep Clean" },
  { id: 6, customer: "Sneha Pillai", order: "SO-1015", rating: 3, comment: "Service was okay but took longer than expected. Results were decent.", date: "2024-07-07", service: "Basic Clean" },
  { id: 7, customer: "Priya Nair", order: "SO-1012", rating: 5, comment: "Super fast and the shoes smell amazing. 10/10!", date: "2024-07-06", service: "Basic Clean" },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`size-4 ${i <= rating ? "fill-warning text-warning" : "text-muted-foreground"}`} />
      ))}
    </div>
  );
}

function Reviews() {
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const dist = [5, 4, 3, 2, 1].map((r) => ({ r, count: reviews.filter((x) => x.rating === r).length }));

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-muted-foreground">Customer feedback & ratings</p>
        <h1 className="font-display text-4xl font-black">Reviews</h1>
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-[300px_1fr]">
        <div className="rounded-2xl border bg-card p-6 shadow-soft flex flex-col items-center justify-center text-center">
          <p className="font-display text-7xl font-black text-primary">{avg}</p>
          <Stars rating={Math.round(Number(avg))} />
          <p className="mt-2 text-sm text-muted-foreground">{reviews.length} reviews</p>
          <div className="mt-4 w-full space-y-2">
            {dist.map(({ r, count }) => (
              <div key={r} className="flex items-center gap-2 text-sm">
                <span className="w-4 text-right font-bold">{r}</span>
                <Star className="size-3 fill-warning text-warning" />
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-warning" style={{ width: `${(count / reviews.length) * 100}%` }} />
                </div>
                <span className="w-4 text-muted-foreground">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-accent font-black text-accent-foreground">{r.customer[0]}</div>
                  <div>
                    <p className="font-bold">{r.customer}</p>
                    <p className="text-xs text-muted-foreground">{r.order} · {r.service}</p>
                  </div>
                </div>
                <Stars rating={r.rating} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-6">"{r.comment}"</p>
              <p className="mt-2 text-xs text-muted-foreground">{r.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
