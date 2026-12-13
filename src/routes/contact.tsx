import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, QUOTE_URL, pageHead } from "@/lib/site";
import { photos } from "@/lib/photos";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get a free quote or call Unity Waste Removals on 07940 771690."),
  component: Page,
});

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 lg:px-8 lg:pt-16">
      <p className="eyebrow text-violet">Contact</p>
      <h1 className="animate-rise mt-5 max-w-3xl font-display text-5xl leading-[1.02] text-navy sm:text-7xl">Let's talk about <span className="italic text-slate">your job.</span></h1>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <a href={QUOTE_URL} target="_blank" rel="noopener" className="group flex flex-col justify-between rounded-3xl bg-violet p-10 text-accent-foreground lg:row-span-2">
          <ArrowUpRight className="h-10 w-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          <div className="mt-16"><p className="font-display text-4xl">Get a Free Quote</p><p className="mt-3 text-accent-foreground/80">Tell us about the job online in a few minutes — the fastest way to a price.</p></div>
        </a>
        <a href={PHONE_TEL} className="rounded-3xl bg-navy p-10 text-navy-foreground hover:bg-navy-deep">
          <Phone className="h-7 w-7 text-violet-soft" /><p className="mt-10 text-sm text-navy-foreground/60">Call Darren & the team</p><p className="font-display text-3xl">{PHONE_DISPLAY}</p>
        </a>
        <a href={`mailto:${EMAIL}`} className="rounded-3xl border bg-card p-10 hover:bg-muted">
          <Mail className="h-7 w-7 text-violet" /><p className="mt-10 text-sm text-muted-foreground">Email</p><p className="break-all font-display text-xl text-navy">{EMAIL}</p>
        </a>
        <img src={photos.teamVan} alt="Unity team with the van" loading="lazy" className="h-64 w-full rounded-3xl object-cover lg:col-span-2" />
      </div>
    </section>
  );
}
