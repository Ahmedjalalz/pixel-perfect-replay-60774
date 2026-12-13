import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand, Faqs, ServiceHero, ServiceList } from "@/components/site/ServicePage";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/safe-place")({
  head: () => pageHead("Safe Place Services", "Help at home, hospital discharge preparation, access assistance, key safes and garden clean-ups for vulnerable residents."),
  component: Page,
});

function Page() {
  return (
    <>
      <ServiceHero index="05" eyebrow="Safe Place Services" title={<>Helping people <span className="italic text-slate">stay at home.</span></>}
        intro="Practical help that makes everyday life safer — from making space for a hospital bed to fitting a key safe for carers."
        image={photos.couple} imageAlt="Older couple relaxing in their garden" secondImage={photos.keySafe} />
      <ServiceList title="How we help" items={["Help at home assistance", "Coming out of hospital help — making space for beds if needed", "Access assistance", "Garden clean-ups", "Locksmith help", "Making areas safe to manoeuvre in everyday life"]} />
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-24 md:grid-cols-3 lg:px-8">
          <div className="rounded-3xl bg-card p-8">
            <img src={photos.keySafe} alt="Key safe" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <h3 className="mt-6 font-display text-2xl text-navy">Security</h3>
            <p className="mt-3 text-sm text-muted-foreground">We fit key safes to add an extra layer of security. Vulnerable people feel safer, and their care or social worker can access the property so they don't have to move.</p>
          </div>
          <div className="rounded-3xl bg-card p-8">
            <img src={photos.sweeping} alt="Sweeping a garden path" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <h3 className="mt-6 font-display text-2xl text-navy">Garden cleans</h3>
            <p className="mt-3 text-sm text-muted-foreground">We remove all debris and waste from the garden, then tidy, sweep and leave the area spotless and risk free — fewer hazards for residents.</p>
          </div>
          <div className="rounded-3xl bg-navy p-8 text-navy-foreground">
            <img src={photos.couple} alt="Couple in garden" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <h3 className="mt-6 font-display text-2xl">Satisfaction</h3>
            <p className="mt-3 text-sm text-navy-foreground/75">With a safer, cleaner garden, residents feel happier and safer outside — spending more time at home and in the fresh air.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <BeforeAfter before={photos.lawnBefore} after={photos.lawnAfter} label="Garden made safe and usable" className="aspect-[16/9]" />
      </section>
      <Faqs items={[
        { q: "Can you prepare a home before someone leaves hospital?", a: "Yes — we can clear and rearrange rooms to make space for beds if needed." },
        { q: "Do you fit key safes?", a: "Yes. Key safes let carers and social workers access the property, helping vulnerable people stay in their homes." },
        { q: "Can a support worker arrange this for someone?", a: "Yes, please get in touch on someone's behalf and we'll work with you." },
      ]} />
      <CtaBand title="Sweep. Safe. Satisfied." />
    </>
  );
}
