import type { Metadata } from "next";
import { CtaBand, IconStats, SectionHead } from "@/components/Blocks";
import { LinkButton } from "@/components/Buttons";
import { Film } from "@/components/Film";
import { Icon } from "@/components/Icons";
import { Figure, Reveal } from "@/components/Motion";
import { PageHead } from "@/components/PageHead";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { emirates, principles, process, studio } from "@/content/studio";

export const metadata: Metadata = { title: "About", description: "Our philosophy, design approach and process — interior design for homes and businesses across the UAE." };

export default function About() {
  return (
    <>
      <PageHead tag="About us" title={<>A design studio for the way people live in the UAE</>} text="We plan the architecture of a room first, then layer the materials, light and furniture that make it feel like yours." />
      <div className="bg-gradient-to-b from-cocoa from-50% to-cream to-50%">
        <div className="wrap"><Figure src="/images/abudhabi.jpg" alt="Living room with bronze lattice screen and views over the water" sizes="(min-width:640px) 80rem, 180vw" className="aspect-[4/3] rounded-3xl sm:aspect-[21/9]" priority /></div>
      </div>

      <section className="wrap section">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="pill">Our philosophy</span>
            <h2 className="h2 mt-4">Good design is felt before it is noticed</h2>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-6 text-muted sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="h3 mb-2 text-ink">Our story</h3>
              <p>{studio.name} takes its name from the Arabic word for mirage, where light on the desert makes a new landscape. We are interested in what light and honest materials can do for everyday rooms.</p>
            </div>
            <div>
              <h3 className="h3 mb-2 text-ink">Our vision</h3>
              <p>A contemporary idea of home and hospitality for the Emirates: rooted in privacy, welcome and climate, and made with care.</p>
            </div>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08} className={`h-full rounded-2xl p-6 ${i % 2 ? "bg-beige" : "bg-cocoa text-cream"}`}>
                <span className="font-display text-sm font-semibold opacity-60">0{i + 1}</span>
                <h3 className="h3 mt-8">{p.title}</h3>
                <p className="mt-2 text-sm opacity-80">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="bg-beige">
        <div className="wrap section">
          <SectionHead tag="Our process" title="Six clear stages from first call to handover" text="You always know what happens next and what you will receive." />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={(i % 3) * 0.08} className="h-full overflow-hidden rounded-2xl bg-cream">
                  <div className="group"><Figure src={s.image} alt="" sizes="(min-width:1024px) 26rem, 100vw" className="aspect-[16/10]" /></div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-cocoa-soft">Step 0{i + 1}</p>
                    <h3 className="h3 mt-1">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted">{s.text}</p>
                    <p className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-4 text-xs font-semibold"><Icon name="check" className="h-4 w-4 text-cocoa" />{s.output}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="craft" className="wrap section grid items-center gap-10 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Figure src="/images/detail-screen.jpg" alt="Bronze geometric screen" sizes="(min-width:1024px) 20rem, 50vw" className="row-span-2 rounded-2xl" />
          <Figure src="/images/detail-marble.jpg" alt="Veined marble counter with walnut" sizes="(min-width:1024px) 20rem, 50vw" className="aspect-square rounded-2xl" />
          <Figure src="/images/detail-shelves.jpg" alt="Backlit walnut shelving" sizes="(min-width:1024px) 20rem, 50vw" className="aspect-square rounded-2xl" />
        </div>
        <Reveal>
          <span className="pill">Craftsmanship</span>
          <h2 className="h2 mt-4">Made with workshops who can meet the drawing</h2>
          <p className="mt-4 text-muted">Joinery, metalwork, stone and upholstery are developed through shop drawings, samples and mock-ups. A junction is approved before it is repeated.</p>
          <LinkButton href="/services#bespoke" className="mt-7">Bespoke furniture</LinkButton>
        </Reveal>
      </section>

      <section className="wrap pb-20">
        <SectionHead tag="Our team" title="The people around your project" text="Every commission is covered by these five roles, so nothing falls between design and site." />
        <ul className="grid gap-3 md:grid-cols-5">
          {[
            ["compass", "Creative direction", "Sets the design idea and keeps it intact."],
            ["building", "Architecture", "Space planning, structure and approvals."],
            ["swatch", "Interiors", "Materials, furniture, lighting and styling."],
            ["sofa", "Joinery & craft", "Bespoke pieces and workshop quality."],
            ["clock", "Delivery", "Programme, procurement and site."],
          ].map(([icon, title, text]) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-white/70 p-5 md:block">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-beige text-cocoa"><Icon name={icon as "compass"} /></span>
              <div>
                <h3 className="!text-base md:mt-6">{title}</h3>
                <p className="mt-1 text-xs text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12"><Film /></div>
      </section>

      <section className="wrap pb-20">
        <IconStats items={[
          { icon: "sofa", value: String(services.length), label: "Design services" },
          { icon: "layers", value: String(projects.length), label: "Design concepts to explore" },
          { icon: "compass", value: String(process.length), label: "Clear project stages" },
          { icon: "pin", value: String(emirates.length), label: "Emirates we design for" },
        ]} />
      </section>

      <section id="uae" className="bg-cocoa-deep text-cream">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="pill">Across the UAE</span>
            <h2 className="h2 mt-4">Seven emirates, one standard of care</h2>
            <p className="mt-4 text-cream/70">Climate, community rules and ways of living change from coast to mountain. Our approach adapts with them.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {emirates.map((e) => (
              <li key={e.name} className="rounded-2xl border border-cream/12 bg-cream/5 p-5 first:sm:col-span-2">
                <h3 className="flex items-center gap-2 !text-base"><Icon name="pin" className="h-4 w-4 text-tan" />{e.name}</h3>
                <p className="mt-2 text-sm text-cream/70">{e.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20"><CtaBand /></div>
    </>
  );
}
