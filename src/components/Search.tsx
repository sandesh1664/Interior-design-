"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categoryLabel, projects } from "@/content/projects";
import { services } from "@/content/services";
import { Icon } from "./Icons";

const index = [
  ...projects.map((p) => ({ title: p.title, meta: `Project · ${categoryLabel(p.category)} · ${p.location}`, href: `/projects/${p.slug}` })),
  ...services.map((s) => ({ title: s.title, meta: `Service · ${s.short}`, href: `/services#${s.slug}` })),
  { title: "About the studio", meta: "Page · Process and approach", href: "/about" },
  { title: "Contact", meta: "Page · Enquiries and consultation", href: "/contact" },
];

export function Search() {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = index.filter((e) => words.every((w) => `${e.title} ${e.meta}`.toLowerCase().includes(w))).slice(0, 8);

  useEffect(() => ref.current?.close(), [pathname]);

  return (
    <>
      <button type="button" aria-label="Search the site" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-current/10">
        <Icon name="search" className="h-5 w-5" />
      </button>
      <dialog ref={ref} className="modal !w-[min(94vw,36rem)]" aria-label="Search" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="rounded-2xl bg-cream p-5 text-ink">
          <div className="flex items-center gap-3">
            <input autoFocus type="search" className="field !mt-0" placeholder="Search projects and services…" aria-label="Search projects and services" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="button" className="link" onClick={() => ref.current?.close()}>Close</button>
          </div>
          <ul className="mt-3 max-h-[55dvh] overflow-y-auto" aria-live="polite">
            {results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={() => ref.current?.close()} className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-beige">
                  <span className="block text-sm font-semibold">{r.title}</span>
                  <span className="block text-xs text-muted">{r.meta}</span>
                </Link>
              </li>
            ))}
            {!results.length && <li className="px-3 py-6 text-sm text-muted">Nothing matches “{query}”.</li>}
          </ul>
        </div>
      </dialog>
    </>
  );
}
