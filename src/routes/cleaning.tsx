import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand, Faqs, ServiceHero, ServiceList } from "@/components/site/ServicePage";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/cleaning")({
  head: () => pageHead("Cleaning Services", "Deep, hazardous, HMO, end-of-tenancy, hoarder, bereavement and regular cleans for homes and businesses."),
  component: Page,
});

function Page() {
  return (
    <>
      <ServiceHero index="02" eyebrow="Cleaning Services" title={<>From grim <span className="italic text-slate">to gleaming.</span></>}
        intro="Specialist cleaning for every situation — including the difficult ones. Domestic and commercial, one-off or regular."
        image={photos.kitchenAfter} imageAlt="A cleaned kitchen with oven and hob" secondImage={photos.hallwayAfter} />
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <BeforeAfter before={photos.kitchenBefore} after={photos.kitchenAfter} label="Kitchen deep clean" className="aspect-[4/5]" />
          <BeforeAfter before={photos.hallwayBefore} after={photos.hallwayAfter} label="Hallway clean" className="aspect-[4/5]" />
        </div>
      </section>
      <ServiceList columns={3} title="Our cleans" items={["Deep cleaning", "Hazardous cleaning", "Sanitisation", "HMO cleaning", "Domestic cleaning", "Commercial cleaning", "Needle sweep", "Bodily fluids", "End of tenancy cleans", "Hoarder cleans", "Bereavement cleans", "Decluttering", "Carpet and sofa cleans", "One-off cleans", "Regular cleans"]} />
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-3 lg:px-8">
          {[["Hazardous & sanitisation", "Needle sweeps and bodily fluid cleans handled with the right care and PPE."], ["Landlords & HMOs", "End of tenancy and HMO cleans to get properties ready for the next occupant."], ["Sensitive situations", "Bereavement and hoarder cleans carried out with patience and respect."]].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-card p-8"><h3 className="font-display text-2xl text-navy">{t}</h3><p className="mt-3 text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
      <Faqs items={[
        { q: "Do you clean commercial premises?", a: "Yes, we offer both domestic and commercial cleaning." },
        { q: "Can you handle hazardous cleans?", a: "Yes — including needle sweeps, bodily fluids and sanitisation. Extra PPE costs may apply." },
        { q: "Do you offer regular cleaning?", a: "We provide both one-off and regular cleans." },
      ]} />
      <CtaBand />
    </>
  );
}
