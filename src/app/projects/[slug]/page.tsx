import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectCard } from "@/components/Blocks";
import { ConsultButton, LinkButton } from "@/components/Buttons";
import { Icon } from "@/components/Icons";
import { Figure, Reveal } from "@/components/Motion";
import { PageHead } from "@/components/PageHead";
import { categoryLabel, getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const others = [1, 2].map((n) => projects[(i + n) % projects.length]);
  const portrait = p.cover.endsWith("dining.jpg") && !p.cover.endsWith("family-dining.jpg");

  return (
    <>
      <PageHead tag={`${categoryLabel(p.category)} concept`} title={p.title} text={p.summary}>
        <p className="flex items-center gap-2 text-sm"><Icon name="pin" className="h-4 w-4 text-tan" />{p.location}</p>
      </PageHead>
      <div className="bg-gradient-to-b from-cocoa from-40% to-cream to-40%">
        <div className="wrap"><Figure src={p.cover} alt={p.alt} sizes="(min-width:640px) 80rem, 180vw" priority className={`rounded-3xl ${portrait ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3] sm:aspect-[16/9]"}`} /></div>
      </div>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link href="/projects" className="link">← All projects</Link>
          <h2 className="h2 mt-6">The design idea</h2>
          {p.story.map((s) => <p key={s} className="mt-4 text-muted">{s}</p>)}
          <p className="mt-6 text-xs text-muted">Concept design. Visuals are AI-generated to communicate intent.</p>
        </Reveal>
        <aside className="rounded-2xl bg-beige p-7 lg:col-span-4 lg:col-start-9">
          <dl>
            {[["Location", p.location], ["Type", categoryLabel(p.category)], ["Status", "Design concept"], ["Materials", p.materials.join(", ")]].map(([k, v]) => (
              <div key={k} className="border-b border-ink/10 py-3 first:pt-0"><dt className="text-xs text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
          <ConsultButton className="mt-6 w-full">Discuss a similar project</ConsultButton>
        </aside>
      </section>

      <section className="wrap grid gap-5 md:grid-cols-2">
        {p.details.map((src, n) => <Figure key={src} src={src} alt={`${p.title} — detail ${n + 1}`} sizes="(min-width:768px) 40rem, 100vw" className="aspect-[4/3] rounded-2xl" />)}
      </section>

      <section className="wrap section">
        <h2 className="h2">Architectural details</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {p.notes.map((n, k) => (
            <li key={n.label} className={`rounded-2xl p-7 ${k === 1 ? "bg-cocoa text-cream" : "bg-beige"}`}>
              <h3 className="h3">{n.label}</h3><p className="mt-2 text-sm opacity-80">{n.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="h2">More projects</h2>
          <LinkButton href="/projects" variant="outline" className="btn-sm">See All Projects</LinkButton>
        </div>
        <div className="grid gap-x-5 gap-y-9 md:grid-cols-2">
          {others.map((q) => <ProjectCard key={q.slug} href={`/projects/${q.slug}`} src={q.cover} alt={q.alt} title={q.title} meta={`${categoryLabel(q.category)} · ${q.location}`} />)}
        </div>
      </section>
    </>
  );
}
