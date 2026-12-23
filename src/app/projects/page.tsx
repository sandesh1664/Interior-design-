import type { Metadata } from "next";
import { Suspense } from "react";
import { CtaBand } from "@/components/Blocks";
import { PageHead } from "@/components/PageHead";
import { FilteredGallery, Gallery } from "@/components/ProjectGallery";

export const metadata: Metadata = { title: "Projects", description: "Design concepts for villas, residences, penthouses, majlis, commercial, hospitality and office interiors across the UAE." };

export default function Projects() {
  return (
    <>
      <PageHead tag="Our projects" title="Spaces designed around the people who use them" text="Explore our design concepts for homes and businesses across the Emirates.">
        <p className="text-xs text-cream/60">These are concept designs shown with AI-generated visuals, not photographs of completed client work.</p>
      </PageHead>
      <Suspense fallback={<Gallery active="all" />}>
        <FilteredGallery />
      </Suspense>
      <CtaBand />
    </>
  );
}
