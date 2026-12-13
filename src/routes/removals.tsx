import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand, Faqs, ServiceHero, ServiceList } from "@/components/site/ServicePage";
import { QuoteButton } from "@/components/site/Buttons";

export const Route = createFileRoute("/removals")({
  head: () => pageHead("Removals", "House, office and emergency moves, bulky items and heavy lifting. Man and van from £195 per day with 2, 3 or 4 person crews."),
  component: Page,
});

function Page() {
  return (
    <>
      <ServiceHero index="03" eyebrow="Removals" title={<>Point A <span className="italic text-slate">to point B.</span></>}
        intro="House moves, office moves and emergency relocations — plus the heavy, awkward items others won't touch. Domestic and commercial."
        image={photos.vanLoad} imageAlt="Unity van loaded with items" secondImage={photos.teamVan} />
      <section className="bg-navy text-navy-foreground">
        <div className="grain">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
            <p className="eyebrow text-violet-soft">Van charge</p>
            <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="font-display text-7xl sm:text-8xl">£195<span className="text-3xl text-navy-foreground/60"> / day</span></p>
                <p className="mt-3 text-navy-foreground/70">From £195 per day · up to approx. 40 miles · man + van days</p>
                <p className="mt-2 text-navy-foreground/70">Pro rata quick fix available at half-day price.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["2", "3", "4"].map((n) => (
                  <div key={n} className="rounded-2xl border border-navy-foreground/20 p-5 text-center"><p className="font-display text-5xl">{n}</p><p className="mt-1 text-xs text-navy-foreground/70">person crew</p></div>
                ))}
              </div>
            </div>
            <div className="mt-10"><QuoteButton variant="light" /></div>
          </div>
        </div>
      </section>
      <ServiceList title="What we move" items={["Moving items from one location to another", "House moves", "Office moves", "Emergency relocations", "Bulky items — fridges, pianos, cupboards", "Lifting heavy items", "Domestic & commercial jobs"]} />
      <Faqs items={[
        { q: "How much does a removal cost?", a: "Our van charge starts from £195 per day, covering up to approximately 40 miles. Half-day quick-fix jobs are charged pro rata." },
        { q: "How many people will come?", a: "We offer 2, 3 or 4 person crews depending on the size of the job." },
        { q: "Can you move pianos and fridges?", a: "Yes, we move bulky and heavy items including fridges, pianos and cupboards." },
        { q: "Can you help at short notice?", a: "We offer emergency relocations — get in touch and we'll do our best to help." },
      ]} />
      <CtaBand />
    </>
  );
}
