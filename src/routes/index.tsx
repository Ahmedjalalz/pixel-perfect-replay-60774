import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Building2, HeartHandshake, Recycle, ShieldCheck, Truck, Users } from "lucide-react";
import { photos } from "@/lib/photos";
import { pageHead, services } from "@/lib/site";
import { CallButton, QuoteButton } from "@/components/site/Buttons";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Reviews } from "@/components/site/Reviews";
import { CtaBand } from "@/components/site/ServicePage";

export const Route = createFileRoute("/")({
  head: () => pageHead("More Than Clearance", "Waste removal, cleaning, removals, hoarding support and Safe Place home help from licensed, fully insured waste carriers."),
  component: Index,
});

const serviceImages = [photos.skipFull, photos.kitchenAfter, photos.teamVan, photos.teamClient, photos.sweeping];
const serviceTags = [
  ["Bulky items", "Skip alternative", "Fly-tipping"],
  ["Deep cleans", "HMO", "End of tenancy"],
  ["House moves", "Office moves", "From £195/day"],
  ["Supported", "1-1", "Charity support"],
  ["Help at home", "Key safes", "Gardens"],
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-20 overflow-hidden pt-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="animate-rise flex flex-col justify-center">
            <p className="eyebrow text-violet">Your local waste & removal specialists</p>
            <h1 className="mt-6 font-display text-[3.2rem] leading-[0.98] text-navy sm:text-7xl xl:text-[5.6rem]">
              More than clearance.{" "}
              <span className="italic font-light text-slate">A complete helping hand.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              From waste removal and property clearances to specialist cleaning and personal home support, Unity makes difficult jobs simpler, safer and more manageable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteButton />
              <CallButton />
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t pt-6 text-sm font-medium text-navy">
              {["Fully Insured", "VAT Registered", "Licensed Waste Carriers"].map((t) => (
                <li key={t} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-violet" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4 h-[30rem] sm:h-[38rem]">
            <img src={photos.teamVan} alt="Unity team member beside the branded Unity van" fetchPriority="high" className="col-span-4 row-span-4 h-full w-full rounded-3xl object-cover shadow-2xl shadow-navy/20" />
            <img src={photos.litterPick} alt="Unity team clearing litter after a public event" fetchPriority="high" className="col-span-2 col-start-5 row-span-3 h-full w-full rounded-2xl object-cover" />
            <div className="col-span-2 col-start-5 row-span-3 row-start-4 flex flex-col justify-between rounded-2xl bg-navy p-5 text-navy-foreground">
              <Recycle className="h-6 w-6 text-violet-soft" />
              <p className="font-display text-sm leading-snug sm:text-lg">Around 30% of waste recycled on average</p>
            </div>
            <img src={photos.teamAdvice} alt="Unity team member speaking with a resident" className="col-span-4 row-span-2 row-start-5 h-full w-full rounded-2xl object-cover object-top" />
          </div>
        </div>
      </section>

      {/* Difference */}
      <section className="bg-navy text-navy-foreground">
        <div className="grain">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
              <h2 className="font-display text-5xl leading-[1.02] sm:text-6xl">One company.<br /><span className="italic text-violet-soft">More ways to help.</span></h2>
              <p className="text-lg text-navy-foreground/70">
                Practical clearance work sits alongside specialist, people-first support. Whether it's a single sofa, a three-floor office or a home that has become hard to live in, Unity works with individuals, households, landlords, businesses and support workers — with patience, dignity and respect.
              </p>
            </div>
            <div className="mt-16 grid gap-4 md:grid-cols-6">
              {services.map((s, i) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className={`group relative overflow-hidden rounded-3xl ${["md:col-span-4 md:row-span-2 h-96 md:h-auto", "md:col-span-2 h-72", "md:col-span-2 h-72", "md:col-span-3 h-80", "md:col-span-3 h-80"][i]}`}
                >
                  <img src={serviceImages[i]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/40 to-transparent" />
                  <div className="relative flex h-full flex-col justify-end p-7">
                    <span className="font-display text-sm text-violet-soft">0{i + 1}</span>
                    <h3 className="mt-1 font-display text-3xl">{s.name}</h3>
                    <p className="mt-2 max-w-sm text-sm text-navy-foreground/75">{s.short}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {serviceTags[i]?.map((t) => <span key={t} className="rounded-full border border-navy-foreground/25 px-3 py-1 text-xs">{t}</span>)}
                    </div>
                    <ArrowRight className="absolute right-7 top-7 h-6 w-6 -rotate-45 transition-transform group-hover:rotate-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skip alternative */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative order-2 lg:order-1">
            <img src={photos.skipFull} alt="An overflowing skip on a residential street" loading="lazy" className="aspect-[5/4] w-full rounded-3xl object-cover grayscale-[40%]" />
            <img src={photos.workerBin} alt="Unity team member loading waste" loading="lazy" className="absolute -bottom-10 -right-4 w-2/5 rounded-2xl border-8 border-background object-cover shadow-xl sm:right-8" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow text-violet">The skip alternative</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] text-navy">Skip the skip.<br /><span className="italic text-slate">We do all the work.</span></h2>
            <ol className="mt-10 space-y-0">
              {[
                ["Cheaper", "A cheaper alternative to hiring a skip."],
                ["No space needed", "No place to put a skip? No problem."],
                ["Nothing left overnight", "No worrying about leaving a skip unattended at night."],
                ["Done for you", "Our team loads, clears and takes it all away."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] border-t py-5">
                  <span className="font-display text-2xl text-violet">{i + 1}</span>
                  <span><span className="block font-semibold text-navy">{t}</span><span className="text-muted-foreground">{d}</span></span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><QuoteButton /><Link to="/waste-removal" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-navy hover:text-violet">Waste removal services <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      {/* Human side / Hoarding & Safe Place */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="eyebrow text-violet">The Unity approach</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.05] text-navy">Support, <span className="italic">not just clear.</span></h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Some jobs need more than a van. We work alongside residents and their support networks to improve living conditions — from hoarding support to making space for a hospital bed or fitting a key safe so carers can get in.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {[["Build trust", "Listen, understand, respect choices."], ["Plan together", "Agree priorities with the resident and support worker."], ["Reduce risk", "Health and safety, clear access routes."], ["Support", "Work at a suitable pace towards a safer home."]].map(([t, d]) => (
                  <div key={t} className="rounded-2xl bg-card p-5">
                    <p className="font-display text-xl text-navy">{t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold">
                <Link to="/hoarding-support" className="inline-flex items-center gap-2 text-navy hover:text-violet">Hoarding Support <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/safe-place" className="inline-flex items-center gap-2 text-navy hover:text-violet">Safe Place Services <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={photos.teamClient} alt="Unity team member supporting a resident at home" loading="lazy" className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" />
              <img src={photos.couple} alt="Older couple sitting together in a garden" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              <img src={photos.keySafe} alt="A key safe fitted to a brick wall" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Give back */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid overflow-hidden rounded-3xl bg-navy-deep text-navy-foreground lg:grid-cols-2">
          <div className="p-10 sm:p-14">
            <HeartHandshake className="h-8 w-8 text-violet-soft" />
            <p className="eyebrow mt-6 text-violet-soft">The Give Back Programme</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Good furniture deserves a second home.</h2>
            <p className="mt-5 text-navy-foreground/70">
              We recycle and reuse unwanted furniture, making it available at significantly reduced prices to individuals and families experiencing financial hardship — helping them furnish their homes without falling into debt.
            </p>
            <Link to="/give-back" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-navy hover:bg-sand">Discover Give Back <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-col justify-center gap-6 bg-violet/15 p-10 sm:p-14">
            <p className="eyebrow text-violet-soft">Package example</p>
            <p className="text-sm text-navy-foreground/70">Bed · TV · Fridge · Wardrobe · Sofa</p>
            <div className="flex items-end gap-8">
              <div><p className="text-xs text-navy-foreground/60">Typical cost</p><p className="font-display text-5xl text-navy-foreground/50 line-through decoration-violet decoration-2">£830</p></div>
              <div><p className="text-xs text-violet-soft">Through Give Back</p><p className="font-display text-7xl">£150</p></div>
            </div>
            <p className="flex items-center gap-2 border-t border-navy-foreground/15 pt-6 text-sm text-navy-foreground/75"><Recycle className="h-4 w-4 text-violet-soft" /> On our waste jobs we recycle around 30% of all disposable waste on average.</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-violet">Real projects</p>
              <h2 className="mt-4 font-display text-5xl text-navy">Before. After. <span className="italic text-slate">Breathe.</span></h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Drag the slider to see the difference. Every photo is from a real Unity job.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <BeforeAfter before={photos.gardenBefore} after={photos.gardenAfter} label="Garden & rubble clearance" className="aspect-square md:col-span-2 md:aspect-[16/10]" />
            <BeforeAfter before={photos.kitchenBefore} after={photos.kitchenAfter} label="Kitchen deep clean" className="aspect-[3/4] md:aspect-auto" />
            <BeforeAfter before={photos.hallwayBefore} after={photos.hallwayAfter} label="Hallway clean" className="aspect-[3/4]" />
            <BeforeAfter before={photos.lawnBefore} after={photos.lawnAfter} label="Garden clean-up" className="aspect-square md:col-span-2 md:aspect-auto" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[[photos.hoardGarage, "Garage clearance"], [photos.furnitureClear, "Property clearance"], [photos.vanLoad, "Fully loaded van"], [photos.flyTip, "Fly-tipping clearance"]].map(([src, l]) => (
              <figure key={l} className="relative overflow-hidden rounded-2xl">
                <img src={src} alt={l} loading="lazy" className="aspect-square w-full object-cover" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-navy">{l}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex justify-center"><QuoteButton variant="navy" /></div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow text-violet">In their words</p>
          <h2 className="mt-4 font-display text-5xl text-navy">"What a team."</h2>
        </div>
        <Reviews />
      </section>

      {/* Trust */}
      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl divide-y px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x lg:px-8">
          {[[Truck, "Licensed Waste Carriers"], [ShieldCheck, "Fully Insured"], [BadgeCheck, "VAT Registered"], [Building2, "Domestic & Commercial"], [Users, "Professional Clearance Teams"]].map(([Icon, t]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={t as string} className="flex items-center gap-4 py-8 lg:justify-center lg:px-4">
                <I className="h-6 w-6 shrink-0 text-violet" />
                <span className="font-display text-lg leading-tight text-navy">{t as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand title="Let's make the difficult job simple." />
    </>
  );
}
