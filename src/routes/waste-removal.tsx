import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand, Faqs, ServiceHero, ServiceList } from "@/components/site/ServicePage";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/waste-removal")({
  head: () => pageHead("Waste Removal", "Licensed waste carriers for bulky items, garden waste, construction, fly-tipping and encampment clearances — plus a cheaper skip alternative."),
  component: Page,
});

function Page() {
  return (
    <>
      <ServiceHero index="01" eyebrow="Waste Removal" title={<>Cleared, <span className="italic text-slate">properly.</span></>}
        intro="From a single bulky item to a full construction clearance, our licensed team loads, removes and responsibly disposes of it — domestic and commercial."
        image={photos.wasteBags} imageAlt="Bags of waste ready for collection" secondImage={photos.workerBin} />
      <ServiceList title="What we clear" items={["Licensed waste carrier services", "Bulky item removal", "Skip alternative service", "Domestic & commercial waste", "Garden waste", "Small demolitions", "Construction clearances", "Fly-tipping clearances", "Encampment clearances"]} />
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="eyebrow text-violet-soft">Alternative skip service</p>
            <h2 className="mt-4 font-display text-5xl">Why hire a skip at all?</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {[["Cheaper!", "A lower-cost alternative to skip hire."], ["No place to put a skip?", "We don't need driveway or road space."], ["Worried about it at night?", "Nothing is left unattended overnight."], ["We do all the work!", "We load it, clear it and take it away."]].map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-navy-foreground/15 p-6"><p className="font-display text-xl">{t}</p><p className="mt-2 text-sm text-navy-foreground/70">{d}</p></li>
              ))}
            </ul>
          </div>
          <img src={photos.skipFull} alt="Overflowing skip on a street" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow text-violet">Encampment & public clean-ups</p>
            <h2 className="mt-4 font-display text-4xl text-navy">When the crowds leave, we arrive.</h2>
            <p className="mt-5 text-muted-foreground">We take on the clean-ups others avoid, restoring public spaces quickly and safely.</p>
            <ul className="mt-8 space-y-3 text-navy">
              {["Public mess left behind", "Local fairs", "Travellers' mess", "Local festival clean-ups"].map((i) => <li key={i} className="border-b pb-3 font-display text-xl">{i}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={photos.litterPick} alt="Team litter picking a field after an event" loading="lazy" className="col-span-2 aspect-[16/9] w-full rounded-3xl object-cover" />
            <img src={photos.flyTip} alt="Fly-tipped mattress and rubbish" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            <img src={photos.rubble} alt="Pile of mixed waste" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
          </div>
        </div>
        <BeforeAfter before={photos.gardenBefore} after={photos.gardenAfter} label="Rubble and timber cleared from a rear yard" className="mt-16 aspect-[16/9]" />
      </section>
      <Faqs items={[
        { q: "Are you licensed to carry waste?", a: "Yes. Unity are licensed waste carriers, fully insured and VAT registered." },
        { q: "Do you take commercial waste?", a: "Yes — we handle both domestic and commercial waste, including offices and construction clearances." },
        { q: "Is your service cheaper than a skip?", a: "Our alternative skip service is designed to be a cheaper option, and we do all of the loading for you." },
        { q: "Do you recycle?", a: "On our waste jobs we recycle around 30% of all disposable waste on average, donating usable items or sending them to be made into new things." },
      ]} />
      <CtaBand />
    </>
  );
}
