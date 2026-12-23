"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { categoryLabel, projects } from "@/content/projects";
import { Icon } from "./Icons";
import { Figure } from "./Motion";

const order = ["family-home", "house-of-still-water", "directors-office", "majlis-of-light", "vaulted-table", "skyline-penthouse", "mangrove-residence", "stone-gallery"];
const list = order.map((slug) => projects.find((p) => p.slug === slug)!);

export function LatestProjects() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const t = track.current!;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  }, []);
  useEffect(update, [update]);
  const move = (dir: number) => track.current!.scrollBy({ left: dir * (track.current!.firstElementChild!.clientWidth + 20), behavior: "smooth" });

  return (
    <div className="wrap">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="pill">Our projects</span>
          <h2 className="h2 mt-4">Explore our latest<br />project concepts</h2>
        </div>
        <p className="max-w-xs text-sm text-muted">From family homes to commercial spaces, see how we bring design and function together.</p>
        <div className="flex gap-2">
          <button type="button" className="round" aria-label="Previous projects" disabled={edge.start} onClick={() => move(-1)}>←</button>
          <button type="button" className="round" aria-label="Next projects" disabled={edge.end} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <ul ref={track} onScroll={update} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none]">
        {list.map((p) => (
          <li key={p.slug} className="w-[82%] flex-none snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">
            <Link href={`/projects/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl bg-white shadow-[0_16px_40px_-30px_rgb(62_35_23/0.5)]">
              <Figure src={p.cover} alt={p.alt} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3]" />
              <div className="p-5">
                <h3 className="!text-base">{p.title}</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-muted">
                  <li className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4" />{p.location}</li>
                  <li className="flex items-center gap-2"><Icon name="building" className="h-4 w-4" />{categoryLabel(p.category)}</li>
                  <li className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2"><Icon name="swatch" className="h-4 w-4 flex-none" /><span className="truncate">{p.materials.slice(0, 2).join(", ")}</span></span>
                    <span className="round !h-8 !w-8 text-sm" aria-hidden="true">→</span>
                  </li>
                </ul>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
