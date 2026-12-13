import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { CallButton, QuoteButton } from "./Buttons";

export function ServiceHero({ index, eyebrow, title, intro, image, imageAlt, secondImage }: {
  index: string; eyebrow: string; title: ReactNode; intro: string; image: string; imageAlt: string; secondImage?: string;
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8 lg:pt-16">
      <div className="animate-rise">
        <p className="eyebrow text-violet">{index} — {eyebrow}</p>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] text-navy sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{intro}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><QuoteButton /><CallButton /></div>
      </div>
      <div className="relative">
        <img src={image} alt={imageAlt} fetchPriority="high" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl shadow-navy/20 lg:ml-auto lg:w-[85%]" />
        {secondImage && (
          <img src={secondImage} alt="" loading="lazy" className="absolute -bottom-8 left-0 hidden aspect-square w-48 rounded-2xl border-8 border-background object-cover shadow-xl sm:block" />
        )}
      </div>
    </section>
  );
}

export function ServiceList({ title, items, columns = 2 }: { title: string; items: readonly string[]; columns?: 2 | 3 }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-4xl text-navy">{title}</h2>
        <ul className={`grid gap-x-10 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
          {items.map((it) => (
            <li key={it} className="flex items-start gap-3 border-b py-4 text-navy">
              <Check className="mt-1 h-4 w-4 shrink-0 text-violet" /> {it}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-[1fr_2fr] lg:px-8">
        <div>
          <p className="eyebrow text-violet">Questions</p>
          <h2 className="mt-4 font-display text-4xl text-navy">Good to know</h2>
        </div>
        <div className="divide-y divide-navy/10 border-y border-navy/10">
          {items.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-navy">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/20 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Tell us about the job.", text = "Get a free, no-obligation quote in a few minutes, or give Darren and the team a call." }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grain relative overflow-hidden rounded-3xl bg-navy px-8 py-16 text-navy-foreground sm:px-14">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
            <p className="mt-4 max-w-lg text-navy-foreground/70">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end"><QuoteButton /><CallButton tone="light" /></div>
        </div>
      </div>
    </section>
  );
}
