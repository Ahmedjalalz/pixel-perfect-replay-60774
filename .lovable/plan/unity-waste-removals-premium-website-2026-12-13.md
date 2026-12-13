# Unity Waste Removals — Premium Website

A multi-page, art-directed website built from the brief and the 19-page services PDF. All "Get a Free Quote" buttons link to the existing quote system (moving.jeltech.net/unitywasteremovals); all phone links use tel:07940771690. No quote form is rebuilt.

## Visual direction
- Palette: deep navy, slate/muted blue, warm off-white, purple accent from the logo, subtle neutrals.
- Type: a confident editorial serif for headlines (e.g. Fraunces) paired with a clean sans (e.g. Inter Tight).
- Editorial, asymmetric photo layouts, generous whitespace, restrained rounded cards, subtle scroll-in motion.
- Photography: real project photos and review screenshots extracted from the PDF; logo taken from the current site. Generated photos only where the PDF has none (e.g. hero van/team if needed), clearly secondary.

## Pages
1. Home — sticky nav (phone + quote CTA, services dropdown, polished mobile menu); hero "More Than Clearance. A Complete Helping Hand." with trust strip (Fully Insured, VAT Registered, Licensed Waste Carriers); "One Company. More Ways to Help." with varied layout for the five services; services overview; skip-alternative highlight; Give Back feature (£830 vs £150 package example); recycling (~30% recycled on average); project showcase with before/after; real reviews from the PDF; trust section; final CTA; footer.
2. Waste Removal — all listed services, skip alternative advantages, encampment clearances (public mess, local fairs, travellers' mess, festival clean-ups).
3. Cleaning Services — deep, hazardous, HMO, domestic, commercial, needle sweep, bodily fluids, end of tenancy, hoarder, carpet & sofa, one-off, regular, bereavement, decluttering.
4. Removals — A to B, house/office moves, emergency relocations, bulky items, van from £195/day (approx. 40 miles), half-day quick fix, 2/3/4-man crews.
5. Hoarding Support — general, supported, 1-1, charity support; supported vs unsupported rates; four-step approach (Build Trust, Plan Together, Reduce Risk, Support Not Just Clear).
6. Safe Place Services — help at home, hospital discharge space, access assistance, key safes/locksmith, garden clean-ups, safe movement.
7. Give Back Programme — mission, start-up packages, partnership with local authorities, package example.
8. About Unity — story and values built only from PDF/site facts.
9. Contact — phone, email (darren@unitywasteremovals.co.uk), quote CTA; no new form.

Each service page: own hero, details, imagery, benefits, FAQs (answers drawn only from documented facts), quote CTA.

## Content rules
- No invented services, prices, awards, stats, reviewer names or social URLs. Social links only if found on the current site.

## Technical details
- TanStack Start file routes: `/`, `/waste-removal`, `/cleaning`, `/removals`, `/hoarding-support`, `/safe-place`, `/give-back`, `/about`, `/contact`, each with its own head() title/description/og.
- Shared `SiteHeader`, `SiteFooter`, `QuoteButton`, `CallButton`, `ServicePageLayout`; constants for quote URL/phone/email in `src/lib/site.ts`.
- Design tokens in `src/styles.css` (oklch), fonts via head links.
- Images extracted from the PDF with pypdf, uploaded as Lovable assets; logo fetched from the current site; favicon from logo.
- No backend needed.
