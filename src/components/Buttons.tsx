"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useConsultation } from "./Consultation";

export function Arrow() {
  const svg = (
    <svg viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6h13M9.500 1.500 14 6l-4.500 4.500" />
    </svg>
  );
  return (
    <span className="arrow" aria-hidden="true">
      {svg}
      {svg}
    </span>
  );
}

type Variant = "dark" | "light" | "outline";

export function ConsultButton({ children = "Book a Consultation", service, variant = "dark", className = "" }: { children?: ReactNode; service?: string; variant?: Variant; className?: string }) {
  const { open } = useConsultation();
  return (
    <button type="button" onClick={() => open(service)} aria-haspopup="dialog" className={`btn btn-${variant} ${className}`}>
      {children}
      <Arrow />
    </button>
  );
}

export function LinkButton({ href, children, variant = "dark", className = "" }: { href: string; children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}
