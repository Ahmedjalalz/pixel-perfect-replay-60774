import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand, Faqs, ServiceHero, ServiceList } from "@/components/site/ServicePage";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/hoarding-support")({
  head: () => pageHead("Hoarding Support", "Supported hoarding clearances working alongside residents and support workers with dignity, patience and respect."),
  component: Page,
});

function Page() {
  return (
    <>
      <ServiceHero index="04" eyebrow="Hoarding Support" title={<>Dignity, patience <span className="italic text-slate">and respect.</span></>}
        intro="We work alongside residents and their support networks to improve living conditions — at a pace that works for them."
        image={photos.teamClient} imageAlt="Unity team member talking with a resident in a cluttered home" secondImage={photos.teamAdvice} />
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <h2 className="font-display text-4xl text-navy">How we work</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {[["Build trust", "Listen to the resident, understand their circumstances and respect their choices."], ["Plan together", "Agree priorities and a realistic clearance plan with the resident and support worker."], ["Reduce risk", "Focus on health and safety, clear access routes and making essential areas usable."], ["Support, not just clear", "Work at a suitable pace and help create a safer, more manageable home."]].map(([t, d], i) => (
              <li key={t} className="rounded-3xl bg-card p-7"><span className="font-display text-4xl text-violet">0{i + 1}</span><h3 className="mt-6 font-display text-2xl text-navy">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <ServiceList title="Support we offer" items={["General hoarding clearances", "Supported hoarding clearances", "1-1 support", "Charity hoarding support"]} />
      <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy p-10 text-navy-foreground">
            <p className="eyebrow text-violet-soft">Supported rates</p>
            <p className="mt-5 text-navy-foreground/80">We liaise with and support the client and their support worker or mental health worker to help and encourage the client to reduce items stored. We look to gain trust, with priorities of health and safety, mental health awareness and building trust.</p>
            <p className="mt-5 text-navy-foreground/80">The price is agreed before the job begins, based on time, expectations and the support required.</p>
          </div>
          <div className="rounded-3xl border bg-card p-10">
            <p className="eyebrow text-violet">Unsupported rates</p>
            <p className="mt-5 text-muted-foreground">For example, if the client has passed away and everything needs to be disposed of. Extra PPE costs may be required, and extra cost will be added if hazardous waste is involved.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <BeforeAfter before={photos.hoardRoom} after={photos.roomCleared} label="Room clearance" className="aspect-[4/5]" />
          <img src={photos.hoardGarage} alt="Cluttered garage before clearance" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </div>
      </section>
      <Faqs items={[
        { q: "Will you just throw everything away?", a: "No. On supported jobs we plan together with the resident and their support worker, respecting their choices and working at a suitable pace." },
        { q: "How is the price decided?", a: "Supported prices are agreed before the job begins, based on time, expectations and the support required." },
        { q: "Can you work with social or mental health workers?", a: "Yes — we regularly liaise with support workers and mental health workers." },
      ]} />
      <CtaBand title="A safer home starts with a conversation." />
    </>
  );
}
