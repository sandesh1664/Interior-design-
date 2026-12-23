import type { Metadata } from "next";
import { ConsultButton } from "@/components/Buttons";
import { FloorPlan } from "@/components/Drawings";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icons";
import { Figure, Reveal } from "@/components/Motion";
import { PageHead } from "@/components/PageHead";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Services", description: "Villa, penthouse, apartment, commercial, hospitality and office interiors, space planning, bespoke furniture and turnkey delivery in the UAE." };

export default function Services() {
  return (
    <>
      <PageHead tag="Our services" title="Interior design services for homes and businesses" text="From a single space plan to a complete turnkey villa, each service is led with the same attention to detail.">
        <ConsultButton variant="light" />
      </PageHead>

      <nav aria-label="Services index" className="border-b border-ink/10 bg-beige">
        <ul className="wrap flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] lg:flex-wrap">
          {services.map((s) => (
            <li key={s.slug} className="flex-none"><a href={`#${s.slug}`} className="btn btn-outline btn-sm !font-medium">{s.title}</a></li>
          ))}
        </ul>
      </nav>

      <div className="wrap space-y-5 py-12 lg:py-20">
        {services.map((s, i) => {
          // Alternate surface and image side so neighbouring services never look alike.
          const tone = ["bg-white/70", "bg-cocoa text-cream", "bg-beige"][i % 3];
          const dark = i % 3 === 1;
          return (
            <section key={s.slug} id={s.slug} className={`grid overflow-hidden rounded-3xl lg:grid-cols-12 ${tone}`}>
              <div className={`relative min-h-64 sm:min-h-96 ${i % 2 ? "lg:order-2" : ""} ${i % 4 < 2 ? "lg:col-span-7" : "lg:col-span-6"}`}>
                {s.image ? (
                  <Figure src={s.image} alt={s.alt} sizes="(min-width:1024px) 46rem, (min-width:640px) 100vw, 180vw" className="!absolute inset-0" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-sand p-4 text-cocoa sm:p-10"><FloorPlan className="max-h-full w-full" /></div>
                )}
              </div>
              <Reveal className={`p-7 sm:p-12 ${i % 4 < 2 ? "lg:col-span-5" : "lg:col-span-6"}`}>
                <p className={`text-xs font-semibold ${dark ? "text-tan" : "text-cocoa-soft"}`}>{String(i + 1).padStart(2, "0")} · {s.group}</p>
                <h2 className="h2 mt-3 !text-[clamp(1.6rem,2.6vw,2.2rem)]">{s.title}</h2>
                <p className="mt-3 font-medium">{s.short}</p>
                <p className={`mt-2 text-sm ${dark ? "text-cream/75" : "text-muted"}`}>{s.text}</p>
                <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                  {s.scope.map((item) => <li key={item} className="flex gap-2"><Icon name="check" className={`mt-1 h-4 w-4 flex-none ${dark ? "text-tan" : "text-cocoa"}`} />{item}</li>)}
                </ul>
                <ConsultButton service={s.title} variant={dark ? "light" : "dark"} className="mt-8">Enquire now</ConsultButton>
              </Reveal>
            </section>
          );
        })}
      </div>

      <section id="consultation" className="bg-beige">
        <div className="wrap section grid gap-10 lg:grid-cols-2">
          <div>
            <span className="pill">Project consultation</span>
            <h2 className="h2 mt-4">Tell us about your project</h2>
            <p className="mt-4 max-w-md text-muted">Two short steps: what you are designing, where it is and when you would like to begin.</p>
            <Figure src="/images/lounge-warm.jpg" alt="Calm lounge with cream armchair" sizes="(min-width:1024px) 38rem, 100vw" className="mt-8 aspect-[16/10] rounded-2xl" />
          </div>
          <div className="rounded-3xl bg-cream p-6 sm:p-10"><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
