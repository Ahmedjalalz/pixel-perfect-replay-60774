import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, Home, Landmark, PiggyBank } from "lucide-react";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand } from "@/components/site/ServicePage";
import { CallButton, QuoteButton } from "@/components/site/Buttons";

export const Route = createFileRoute("/give-back")({
  head: () => pageHead("Give Back Programme", "Reusing unwanted furniture at significantly reduced prices for families facing hardship, with start-up packages for people moving into new homes."),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8 lg:pt-16">
        <p className="eyebrow text-violet">The Give Back Programme</p>
        <h1 className="animate-rise mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-navy sm:text-7xl">Unwanted furniture. <span className="italic text-slate">A new start for someone else.</span></h1>
        <p className="mt-7 max-w-2xl text-lg text-muted-foreground">Give Back recycles and reuses unwanted furniture, making it available at significantly reduced prices to individuals and families experiencing financial hardship — helping vulnerable households furnish their homes affordably while reducing the risk of unnecessary debt.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><QuoteButton /><CallButton /></div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4 lg:px-8">
        {[[HeartHandshake, "Give old furniture to the less fortunate and vulnerable — for a discount on your job"], [Home, "'Start up' packages for vulnerable people moving into new homes"], [PiggyBank, "Prevents people from getting into debt with these items"], [Landmark, "Potential to become a really big programme in different communities"]].map(([I, t], i) => {
          const Icon = I as typeof Home;
          return (
            <div key={i} className={`rounded-3xl p-8 ${i === 1 ? "bg-navy text-navy-foreground" : "bg-sand text-navy"}`}>
              <Icon className="h-7 w-7 text-violet" />
              <p className="mt-10 font-display text-xl leading-snug">{t as string}</p>
            </div>
          );
        })}
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-navy-deep text-navy-foreground lg:grid-cols-2">
          <img src={photos.furnitureClear} alt="Furniture collected from a clearance" loading="lazy" className="h-full min-h-80 w-full object-cover" />
          <div className="p-10 sm:p-14">
            <p className="eyebrow text-violet-soft">Package example</p>
            <ul className="mt-6 flex flex-wrap gap-2">{["Bed", "TV", "Fridge", "Wardrobe", "Sofa"].map((x) => <li key={x} className="rounded-full border border-navy-foreground/25 px-4 py-1.5 text-sm">{x}</li>)}</ul>
            <div className="mt-10 flex items-end gap-10">
              <div><p className="text-xs text-navy-foreground/60">Typical cost</p><p className="font-display text-5xl text-navy-foreground/50 line-through decoration-violet">£830</p></div>
              <div><p className="text-xs text-violet-soft">Give Back package</p><p className="font-display text-8xl">£150</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <h2 className="font-display text-4xl leading-tight text-navy sm:text-5xl">Already working locally. <span className="italic text-slate">Ready to grow.</span></h2>
          <div className="space-y-5 text-lg text-muted-foreground">
            <p>The initiative is already successful within the local community, and there is significant potential for growth. We aim to introduce Give Back Start-Up Packages for individuals and families moving into new accommodation who have little or no furniture.</p>
            <p>By working in partnership with local authorities and housing providers, Give Back could offer a cost-effective alternative to sourcing and supplying new furniture — reducing pressure on public services while ensuring families have access to essential household items.</p>
            <p className="font-semibold text-navy">Local authority or housing provider? Call us to talk about partnering.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Clearing out? Your old furniture could help." text="Get a quote for your clearance and ask us about the Give Back discount." />
    </>
  );
}
