"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { categories, categoryLabel, projects, type CategoryId, type Project } from "@/content/projects";
import { ProjectCard } from "./Blocks";
import { Icon } from "./Icons";

function Entry({ p, wide }: { p: Project; wide: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`fade-up ${wide ? "md:col-span-2" : ""}`}>
      <ProjectCard href={`/projects/${p.slug}`} src={p.cover} alt={p.alt} title={p.title} meta={`${categoryLabel(p.category)} · ${p.location}`} ratio={wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"} sizes={wide ? "(min-width:768px) 80rem, 100vw" : "(min-width:768px) 40rem, 100vw"} />
      <p className="mt-3 text-sm text-muted">{p.summary}</p>
      <button type="button" className="link mt-3" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} architectural details <span aria-hidden="true">{open ? "−" : "+"}</span></button>
      {open && (
        <dl className="fade-up mt-3 grid gap-3 rounded-2xl bg-beige p-5 text-sm sm:grid-cols-2">
          {p.notes.map((n) => <div key={n.label}><dt className="font-semibold">{n.label}</dt><dd className="text-muted">{n.text}</dd></div>)}
          <div><dt className="flex items-center gap-2 font-semibold"><Icon name="swatch" className="h-4 w-4" />Materials</dt><dd className="text-muted">{p.materials.join(", ")}</dd></div>
        </dl>
      )}
    </li>
  );
}

export function Gallery({ active, onSelect }: { active: CategoryId | "all"; onSelect?: (id: CategoryId | "all") => void }) {
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);
  const filters = [{ id: "all" as const, label: "All projects" }, ...categories];
  return (
    <div className="wrap py-12 lg:py-16">
      <div role="group" aria-label="Filter projects by category" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap">
        {filters.map((f) => (
          <button key={f.id} type="button" aria-pressed={active === f.id} onClick={() => onSelect?.(f.id)} className={`btn btn-sm flex-none ${active === f.id ? "btn-dark" : "btn-outline"}`}>
            {f.label}<span className="text-[0.65rem] opacity-60">{f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length}</span>
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted" aria-live="polite">Showing {list.length} design {list.length === 1 ? "concept" : "concepts"}</p>
      <ul key={active} className="mt-5 grid gap-x-5 gap-y-12 md:grid-cols-2">
        {/* a full-width feature opens each run of five; an odd remainder also spans the row */}
        {list.map((p, i) => <Entry key={p.slug} p={p} wide={i % 5 === 0 || (i === list.length - 1 && i % 5 % 2 === 1)} />)}
      </ul>
    </div>
  );
}

export function FilteredGallery() {
  const router = useRouter();
  const param = useSearchParams().get("category");
  const active = categories.find((c) => c.id === param)?.id ?? "all";
  return <Gallery active={active} onSelect={(id) => router.replace(id === "all" ? "/projects" : `/projects?category=${id}`, { scroll: false })} />;
}
