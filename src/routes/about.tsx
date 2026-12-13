import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { pageHead } from "@/lib/site";
import { CtaBand } from "@/components/site/ServicePage";
import { Reviews } from "@/components/site/Reviews";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Unity", "Your local waste and removal specialists — fully insured, VAT registered licensed waste carriers with a genuinely human approach."),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-10 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-16">
        <div className="animate-rise">
          <p className="eyebrow text-violet">About Unity</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] text-navy sm:text-7xl">Practical people. <span className="italic text-slate">Human approach.</span></h1>
          <p className="mt-7 text-lg text-muted-foreground">Unity Waste Removals LTD are your local waste and removal specialists — fully insured, VAT registered and licensed waste carriers. Led by Darren, our team handles everything from bulky item collections and office clearances to removals and specialist cleaning.</p>
          <p className="mt-5 text-lg text-muted-foreground">What sets us apart is how we work with people. We support vulnerable residents, work alongside care and mental health professionals, and give useful furniture a second life through our Give Back Programme.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={photos.teamVan} alt="Unity team with the van" fetchPriority="high" className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" />
          <img src={photos.teamAdvice} alt="Unity team member with a client" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
          <img src={photos.litterPick} alt="Team litter picking" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
        </div>
      </section>
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-3 lg:px-8">
          {[["Sweep.", "We clear and clean thoroughly, leaving spaces spotless and risk free."], ["Safe.", "Health and safety first — for our team, our clients and the people who live there."], ["Satisfied.", "A happy customer is the main goal."]].map(([t, d]) => (
            <div key={t}><p className="font-display text-6xl italic text-violet-soft">{t}</p><p className="mt-4 text-navy-foreground/75">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <h2 className="mb-12 font-display text-4xl text-navy">What customers say</h2>
        <Reviews limit={3} />
      </section>
      <CtaBand />
    </>
  );
}
