import { Star } from "lucide-react";
import { reviews } from "@/lib/site";

export function Reviews({ limit }: { limit?: number }) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  return (
    <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
      {list.map((r, i) => (
        <figure key={r.name} className={`mb-5 break-inside-avoid rounded-2xl border p-7 ${i === 1 ? "bg-navy text-navy-foreground border-transparent" : "bg-card"}`}>
          <div className="flex gap-0.5 text-violet">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}</div>
          <blockquote className={`mt-4 font-display text-lg leading-snug ${i === 1 ? "" : "text-navy"}`}>"{r.text}"</blockquote>
          <figcaption className={`mt-5 text-sm ${i === 1 ? "text-navy-foreground/70" : "text-muted-foreground"}`}>
            <span className="font-semibold">{r.name}</span> · recommends Unity on Facebook
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
