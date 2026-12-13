import { Link } from "@tanstack/react-router";
import logo from "@/assets/unity-logo.png.asset.json";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, services } from "@/lib/site";
import { CallButton, QuoteButton } from "./Buttons";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="grain">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-10 border-b border-navy-foreground/10 pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-6xl">
              Ready when you are.<br />
              <span className="italic text-violet-soft">Let's make it simpler.</span>
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <QuoteButton />
              <CallButton tone="light" />
            </div>
          </div>
          <div className="grid gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <img src={logo.url} alt="Unity Waste Removals logo" width={72} height={72} loading="lazy" className="h-18 w-18 rounded-full" />
              <p className="mt-5 max-w-xs text-sm text-navy-foreground/65">
                Your local waste & removal specialists. Fully insured, VAT registered and licensed waste carriers.
              </p>
            </div>
            <div>
              <p className="eyebrow text-violet-soft">Services</p>
              <ul className="mt-5 space-y-3 text-sm">
                {services.map((s) => (
                  <li key={s.to}><Link to={s.to} className="text-navy-foreground/75 hover:text-navy-foreground">{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-violet-soft">Company</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link to="/" className="text-navy-foreground/75 hover:text-navy-foreground">Home</Link></li>
                <li><Link to="/about" className="text-navy-foreground/75 hover:text-navy-foreground">About Unity</Link></li>
                <li><Link to="/give-back" className="text-navy-foreground/75 hover:text-navy-foreground">Give Back Programme</Link></li>
                <li><Link to="/contact" className="text-navy-foreground/75 hover:text-navy-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-violet-soft">Get in touch</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li><a href={PHONE_TEL} className="font-display text-2xl">{PHONE_DISPLAY}</a></li>
                <li><a href={`mailto:${EMAIL}`} className="break-all text-navy-foreground/75 hover:text-navy-foreground">{EMAIL}</a></li>
              </ul>
            </div>
          </div>
          <p className="mt-16 text-xs text-navy-foreground/45">© {new Date().getFullYear()} Unity Waste Removals LTD. Sweep. Safe. Satisfied.</p>
        </div>
      </div>
    </footer>
  );
}
