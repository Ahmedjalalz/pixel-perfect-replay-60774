import { ArrowUpRight, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, QUOTE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

export function QuoteButton({ className, variant = "violet" }: { className?: string; variant?: "violet" | "light" | "navy" }) {
  const styles = {
    violet: "bg-violet text-accent-foreground hover:bg-violet/90 shadow-[0_10px_30px_-12px_var(--violet)]",
    light: "bg-cream text-navy hover:bg-sand",
    navy: "bg-navy text-navy-foreground hover:bg-navy-deep",
  }[variant];
  return (
    <a
      href={QUOTE_URL}
      target="_blank"
      rel="noopener"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
        styles,
        className,
      )}
    >
      Get a Free Quote
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function CallButton({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <a
      href={PHONE_TEL}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors",
        tone === "dark"
          ? "border-navy/20 text-navy hover:bg-navy hover:text-navy-foreground"
          : "border-navy-foreground/30 text-navy-foreground hover:bg-navy-foreground hover:text-navy",
        className,
      )}
    >
      <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
    </a>
  );
}
