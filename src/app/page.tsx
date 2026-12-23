import Image from "next/image";
import Link from "next/link";
import { IconStats, ProjectCard, SectionHead } from "@/components/Blocks";
import { ConsultButton, LinkButton } from "@/components/Buttons";
import { Film } from "@/components/Film";
import { Icon, type IconName } from "@/components/Icons";
import { LatestProjects } from "@/components/LatestProjects";
import { Figure, Reveal } from "@/components/Motion";
import { categoryLabel, getProject, projects } from "@/content/projects";
import { services } from "@/content/services";
import { emirates, process, studio } from "@/content/studio";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const cards: { href: string; icon: IconName; title: string; text: string; dark: boolean }[] = [
  { href: "/services#residential", icon: "sofa", title: "Residential Design", text: "Beautiful, comfortable homes that reflect your lifestyle.", dark: true },
  { href: "/services#commercial", icon: "building", title: "Commercial Spaces", text: "Functional and inspiring spaces for modern businesses.", dark: false },
  { href: "/services#space-planning", icon: "layers", title: "Space Planning", text: "Smart, stylish and practical solutions for every space.", dark: true },
];

const featured = ["mangrove-residence", "quiet-suite", "family-dining", "directors-office"].map((s) => getProject(s)!);
const lifestyle = ["desert-ridge-villa", "courtyard-pavilion", "terraced-residence"].map((s) => getProject(s)!);

/** Cream shoulders that leave a cocoa "stage" under the armchair. */
function Shoulder({ flip }: { flip?: boolean }) {
  return (
    <div className={`flex h-full flex-1 ${flip ? "-scale-x-100" : ""}`}>
      <div className="h-full flex-1 bg-cream" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="-ml-px h-full w-12 flex-none sm:w-20 lg:w-28">
        <path d="M0 0C55 0 45 100 100 100H0Z" fill="var(--color-cream)" />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <section aria-label="Introduction" className="relative isolate overflow-hidden bg-cocoa text-cream">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_58%,rgb(197_154_120/0.38),transparent_75%)]" />
        <div className="wrap pt-20 lg:pt-24">
          <p aria-hidden="true" className="settle select-none text-center font-display text-[29vw] font-bold leading-[0.82] tracking-[-0.06em] text-sand lg:text-[min(25vw,21rem)]" style={d(0.05)}>{studio.name}</p>
        </div>

        {/* armchair overlaps the wordmark and stands on the stage */}
        <div className="pointer-events-none relative z-10 -mt-[7vw] flex justify-center lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0">
          <div className="settle relative w-[94%] max-w-[36rem] lg:w-[42vw] lg:max-w-[41rem] xl:w-[46vw]" style={d(0.25)}>
            <div aria-hidden="true" className="absolute inset-x-[6%] bottom-0 h-[7%] rounded-[50%] bg-black/45 blur-xl" />
            <Image src="/images/hero-chair.png" alt="Caramel lounge armchair with cream throw, walnut side table with olive branches and a bronze floor lamp" width={995} height={659} priority sizes="(min-width:1024px) 41rem, 94vw" className="relative h-auto w-full" />
          </div>
        </div>

        <div className="wrap relative z-20 grid gap-8 pb-28 pt-8 sm:grid-cols-2 lg:min-h-[17rem] xl:min-h-[21rem] lg:grid-cols-[15rem_1fr_15rem] xl:grid-cols-[17rem_1fr_17rem] lg:items-center lg:pb-28 lg:pt-6">
          <div className="fade-up" style={d(0.35)}>
            <h1 className="text-[1.7rem] !leading-[1.15]">Thoughtful Interior Design for Modern Living.</h1>
            <p className="mt-4 text-sm text-cream/75">We create functional, beautiful and personal spaces across the UAE that truly feel like home.</p>
            <LinkButton href="/projects" variant="light" className="mt-6">Explore Projects</LinkButton>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="fade-up self-end sm:self-center" style={d(0.5)}>
            <p className="font-display text-xl font-medium leading-snug">Transforming spaces into beautiful, functional environments.</p>
            <ConsultButton variant="light" className="mt-6" />
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px flex h-16 lg:h-20">
          <Shoulder />
          <div className="w-[52%] flex-none sm:w-[44%] lg:w-[40%]" />
          <Shoulder flip />
        </div>
      </section>

      {/* 2 · Introduction + services */}
      <section className="wrap pb-16 pt-12">
        <Reveal className="flex items-center gap-10">
          <h2 className="h2 max-w-xl"><span className="text-cocoa-soft">{studio.name}</span> — Spaces Designed for the Way You Live</h2>
          <span aria-hidden="true" className="hidden h-px w-40 bg-ink/30 md:block" />
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <li key={c.href}>
              <Reveal delay={i * 0.1} className="h-full">
                <Link href={c.href} className={`group flex h-full flex-col rounded-2xl p-7 transition-transform duration-500 hover:-translate-y-1.5 ${c.dark ? "bg-gradient-to-br from-cocoa-soft to-cocoa text-cream" : "bg-beige"}`}>
                  <Icon name={c.icon} className="h-9 w-9" />
                  <h3 className="h3 mt-6">{c.title}</h3>
                  <span className="mt-2 flex items-end justify-between gap-4">
                    <span className={`text-sm ${c.dark ? "text-cream/80" : "text-muted"}`}>{c.text}</span>
                    <span className="round !h-9 !w-9" aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 3 · Impact */}
      <section className="wrap pb-20">
        <span className="pill">What we do</span>
        <div className="mt-4 grid gap-6 border-b border-ink/12 pb-8 lg:grid-cols-12 lg:items-center">
          <h2 className="h2 uppercase !font-medium lg:col-span-6">Design and delivery under one roof</h2>
          <p className="text-sm text-muted lg:col-span-3">From first sketch to final styling, we plan thoughtful, functional and timeless spaces for homes and businesses.</p>
          <p className="text-sm text-muted lg:col-span-3 lg:border-l lg:border-ink/12 lg:pl-6">Every project is shaped around detail, quality and the way people live, work and host.</p>
        </div>
        <div className="pt-8">
          <IconStats items={[
            { icon: "sofa", value: String(services.length), label: "Design services" },
            { icon: "layers", value: String(projects.length), label: "Design concepts to explore" },
            { icon: "compass", value: String(process.length), label: "Clear project stages" },
            { icon: "pin", value: String(emirates.length), label: "Emirates we design for" },
          ]} />
        </div>
      </section>

      {/* 4 · Featured projects */}
      <section className="wrap pb-20">
        <SectionHead tag="Our work" title="Featured Projects" text="A selection of our design concepts, shaped with creativity, function and attention to detail." />
        <div className="grid gap-x-5 gap-y-9 md:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} href={`/projects/${p.slug}`} src={p.cover} alt={p.alt} title={p.title} meta={`${categoryLabel(p.category)} · ${p.location}`} />
          ))}
        </div>
      </section>

      {/* 5 · Why choose us */}
      <section className="bg-beige">
        <div className="wrap section grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="pill">Why choose us</span>
            <h2 className="mt-5 text-[clamp(2.6rem,6vw,4.5rem)] !leading-[1.02] text-cocoa-deep">Why Choose<br />{studio.name}?</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:border-l lg:border-ink/15 lg:pl-12">
            <p className="text-lg">We design elegant, functional and personal spaces that reflect your lifestyle and vision.</p>
            <p className="mt-4 text-muted">With a focus on thoughtful design, careful execution and end-to-end support, we create interiors that are comfortable, timeless and built to last in the UAE climate.</p>
            <ul className="mt-6 grid gap-3 text-sm font-medium sm:grid-cols-2">
              {["Layouts planned before finishes", "Materials chosen for Gulf living", "Majlis and family privacy considered", "One team from design to handover"].map((t) => (
                <li key={t} className="flex items-center gap-2.5"><span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-cocoa text-cream"><Icon name="check" className="h-3.5 w-3.5" /></span>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 6 · Designed for your lifestyle */}
      <section className="wrap section">
        <SectionHead tag="Villa concepts" title="Designed for Your Lifestyle" text="Personal design that turns your vision into functional spaces, from family villas to commercial interiors.">
          <LinkButton href="/projects" className="btn-sm">See All Projects</LinkButton>
        </SectionHead>
        <div className="grid gap-5 md:grid-cols-3">
          {lifestyle.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
              <Figure src={p.cover} alt={p.alt} sizes="(min-width:768px) 40vw, 100vw" className="aspect-[5/4] rounded-2xl" />
              <div className="mt-4 flex gap-4">
                <span className="font-display text-2xl font-semibold">0{i + 1}</span>
                <span><span className="block font-display font-semibold">{p.title}</span><span className="mt-1 block text-xs text-muted">{p.summary}</span></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <div className="relative">
            <Figure src="/images/villa-pool.jpg" alt="Contemporary villa reflected in a pool at dusk" sizes="(min-width:1024px) 40rem, 100vw" className="h-full min-h-[26rem] rounded-2xl" position="50% 65%" />
            <span className="absolute left-4 top-4 rounded-full bg-cream px-4 py-1.5 text-xs font-semibold">Inside our approach</span>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {([
              ["layers", "Plan first", "Layouts, light and circulation are resolved before a single finish is chosen."],
              ["swatch", "Real samples", "Stone, timber and fabric are reviewed in the light of your own site."],
              ["compass", "Detailed drawings", "Joinery and lighting are drawn to the millimetre before work begins."],
              ["team", "One point of contact", "Design, procurement and site coordination stay together."],
            ] as [IconName, string, string][]).map(([icon, title, text], i) => (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full rounded-2xl bg-beige p-7">
                  <Icon name={icon} className="h-8 w-8 text-cocoa" />
                  <h3 className="h3 mt-8">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 · Latest projects */}
      <section className="pb-20"><LatestProjects /></section>

      {/* 8 · About the studio */}
      <section className="wrap pb-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="pill">About us</span>
          <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.3rem)]">We are designers, planners and makers <span className="font-normal text-muted">dedicated to crafting exceptional interior spaces.</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted">Our aim is to bridge creativity with function, turning ideas into beautiful, livable and purposeful environments.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Film />
          <div className="flex flex-col rounded-2xl bg-beige p-7">
            <p className="text-xs font-semibold text-muted">Design consultation</p>
            <h3 className="h3 mt-2">Talk to a designer about your space</h3>
            <p className="mt-3 text-sm text-muted">Share your plans, photos or simply an idea. We will help you shape the brief.</p>
            <Figure src="/images/craft-board.jpg" alt="Walnut, travertine and linen details" sizes="20rem" className="my-5 min-h-32 flex-1 rounded-xl" />
            <ConsultButton />
          </div>
        </div>
        <ul className="mt-4 space-y-3">
          {([
            ["sofa", "Residential interiors", "Villas, apartments, penthouses and majlis.", "/services#residential"],
            ["building", "Commercial & hospitality", "Offices, showrooms and restaurants.", "/services#hospitality"],
            ["clock", "Turnkey delivery", "Design, approvals, fit-out and handover.", "/services#turnkey"],
          ] as [IconName, string, string, string][]).map(([icon, title, text, href]) => (
            <li key={title}>
              <Link href={href} className="group flex items-center gap-5 rounded-2xl bg-white/70 p-5 transition-colors hover:bg-beige">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-beige text-cocoa group-hover:bg-cream"><Icon name={icon} /></span>
                <span className="flex-1 sm:border-l sm:border-ink/10 sm:pl-5"><span className="block font-display font-semibold">{title}</span><span className="block text-xs text-muted">{text}</span></span>
                <span className="round" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
