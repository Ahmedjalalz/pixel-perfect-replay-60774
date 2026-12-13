import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import logo from "@/assets/unity-logo.png.asset.json";
import { PHONE_DISPLAY, PHONE_TEL, services } from "@/lib/site";
import { QuoteButton } from "./Buttons";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const link = "text-sm font-medium text-navy/80 transition-colors hover:text-navy";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-cream/90 shadow-[0_1px_0_var(--border)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="Unity Waste Removals logo" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-navy">Unity</span>
            <span className="eyebrow block text-[0.6rem] text-slate">Waste Removals</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <Link to="/" className={link} activeOptions={{ exact: true }} activeProps={{ className: "text-navy" }}>Home</Link>
          <Link to="/about" className={link}>About</Link>
          <div className="group relative">
            <button className={cn(link, "flex items-center gap-1")} aria-haspopup="true">
              Services <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full w-[26rem] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border bg-card p-2 shadow-2xl shadow-navy/10">
                {services.map((s, i) => (
                  <Link key={s.to} to={s.to} className="flex gap-4 rounded-xl p-3 transition-colors hover:bg-muted">
                    <span className="font-display text-sm text-violet">0{i + 1}</span>
                    <span>
                      <span className="block text-sm font-semibold text-navy">{s.name}</span>
                      <span className="block text-xs text-muted-foreground">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/give-back" className={link}>Give Back</Link>
          <Link to="/contact" className={link}>Contact</Link>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={PHONE_TEL} className="flex items-center gap-2 text-sm font-semibold text-navy">
            <Phone className="h-4 w-4 text-violet" /> {PHONE_DISPLAY}
          </a>
          <QuoteButton className="px-5 py-2.5" />
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="h-[calc(100dvh-5rem)] overflow-y-auto border-t bg-cream px-5 pb-10 pt-6 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/give-back", label: "Give Back Programme" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="border-b py-4 font-display text-2xl text-navy">
                {l.label}
              </Link>
            ))}
            <p className="eyebrow mt-8 text-slate">Services</p>
            {services.map((s) => (
              <Link key={s.to} to={s.to} onClick={() => setOpen(false)} className="py-2.5 text-lg text-navy">
                {s.name}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <QuoteButton />
            <a href={PHONE_TEL} className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 px-6 py-3.5 text-sm font-semibold text-navy">
              <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
