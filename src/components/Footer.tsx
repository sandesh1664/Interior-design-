import Link from "next/link";
import { categories } from "@/content/projects";
import { services } from "@/content/services";
import { studio } from "@/content/studio";
import { ConsultButton } from "./Buttons";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

const columns: [string, [string, string][]][] = [
  ["Projects", [["/projects", "All projects"], ...categories.slice(0, 5).map((c) => [`/projects?category=${c.id}`, c.label] as [string, string])]],
  ["Services", ["residential", "space-planning", "bespoke", "hospitality", "offices", "turnkey"].map((slug) => [`/services#${slug}`, services.find((s) => s.slug === slug)!.title.replace(" interiors", "").replace(" solutions", "")] as [string, string])],
  ["Company", [["/about", "About us"], ["/about#process", "Our process"], ["/about#craft", "Craftsmanship"], ["/about#uae", "Across the UAE"]]],
  ["Support", [["/contact", "Contact us"], ["/contact#enquiry", "Book a consultation"], ["/privacy", "Privacy policy"], ["/terms", "Terms of use"]]],
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-cocoa text-cream">
      <div className="wrap pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs font-display text-2xl leading-snug">{studio.philosophy}</p>
            <ConsultButton variant="light" className="mt-7" />
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4 lg:col-span-8">
            {columns.map(([title, items]) => (
              <div key={title}>
                <h2 className="mb-3 !text-[0.7rem] uppercase !tracking-[0.14em] text-tan">{title}</h2>
                <ul className="space-y-2 text-[0.83rem]">
                  {items.map(([href, label]) => <li key={href}><Link href={href} className="text-cream/75 transition-colors hover:text-cream hover:underline hover:underline-offset-4">{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-cream/15 py-6 text-[0.83rem] lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-8">
            <li><a href={`mailto:${studio.email}`} className="flex items-center gap-2 hover:text-tan"><Icon name="mail" className="h-4 w-4" />{studio.email}</a></li>
            <li><a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-tan"><Icon name="phone" className="h-4 w-4" />{studio.phone}</a></li>
            <li className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4" />Serving all seven emirates</li>
          </ul>
          <ul className="flex gap-6">
            {studio.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="link">{s.label}</a></li>)}
          </ul>
        </div>
        <p className="text-xs text-cream/55">© {new Date().getFullYear()} {studio.name} {studio.descriptor}. Project visuals are AI-generated design concepts.</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none mt-4 select-none">
        <svg viewBox="0 0 1000 250" className="block w-full">
          <text x="500" y="262" textAnchor="middle" textLength="970" lengthAdjust="spacingAndGlyphs" fill="#c59a78" fillOpacity="0.28" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 340 }}>{studio.name}</text>
        </svg>
      </div>
    </footer>
  );
}
