"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/content/projects";
import { services } from "@/content/services";
import { studio } from "@/content/studio";
import { ConsultButton } from "./Buttons";
import { Logo } from "./Logo";
import { Search } from "./Search";

type Menu = "services" | "projects";
const links: { href: string; label: string; menu?: Menu }[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", menu: "services" },
  { href: "/projects", label: "Projects", menu: "projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const menus: Record<Menu, { href: string; label: string }[]> = {
  services: services.map((s) => ({ href: `/services#${s.slug}`, label: s.title })),
  projects: [{ href: "/projects", label: "All projects" }, ...categories.map((c) => ({ href: `/projects?category=${c.id}`, label: c.label }))],
};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<Menu | null>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setMenu(null);
    mobile.current?.close();
  }, [pathname]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 text-cream transition-[background-color,box-shadow] duration-500 ${scrolled || menu ? "bg-cocoa-deep shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)]" : ""}`} onMouseLeave={() => setMenu(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
        <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.25rem]" : "h-[5rem]"}`}>
          <Link href="/" aria-label={`${studio.name} — home`}><Logo /></Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {links.map((l) => (
                <li key={l.href} className="relative flex items-center" onMouseEnter={() => setMenu(l.menu ?? null)}>
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} onClick={() => setMenu(null)} className={`relative py-2 text-[0.85rem] font-medium transition-opacity hover:opacity-100 ${isActive(l.href) ? "" : "opacity-75"}`}>
                    {l.label}
                    <span className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-tan transition-transform duration-500 ${isActive(l.href) ? "scale-x-100" : "scale-x-0"}`} />
                  </Link>
                  {l.menu && (
                    <button type="button" aria-expanded={menu === l.menu} aria-label={`Show ${l.label} menu`} onClick={() => setMenu(menu === l.menu ? null : l.menu!)} className="cursor-pointer p-1.5 opacity-70">
                      <svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="currentColor" strokeWidth="1.3" className={`transition-transform duration-300 ${menu === l.menu ? "rotate-180" : ""}`}><path d="m1 1 3.500 3.500L8 1" /></svg>
                    </button>
                  )}
                  {l.menu && menu === l.menu && (
                    <div className="fade-up absolute left-1/2 top-full -translate-x-1/2 pt-5">
                      <ul className={`grid gap-x-2 rounded-2xl bg-cream p-3 text-ink shadow-2xl ${l.menu === "services" ? "w-[34rem] grid-cols-2" : "w-64"}`}>
                        {menus[l.menu].map((m) => (
                          <li key={m.href}><Link href={m.href} onClick={() => setMenu(null)} className="block rounded-lg px-3 py-2 text-[0.83rem] font-medium transition-colors hover:bg-beige">{m.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Search />
            <ConsultButton variant="light" className="btn-sm hidden sm:inline-flex">Consultation</ConsultButton>
            <button type="button" aria-label="Menu" aria-haspopup="dialog" onClick={() => mobile.current?.showModal()} className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden">
              <span className="h-0.5 w-6 rounded bg-current" /><span className="h-0.5 w-6 rounded bg-current" /><span className="h-0.5 w-6 rounded bg-current" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={mobile} className="menu lg:hidden" aria-label="Site menu">
        <div className="flex h-full flex-col overflow-y-auto bg-cocoa-deep px-6 pb-8 text-cream">
          <div className="flex h-20 flex-none items-center justify-between">
            <Logo />
            <button type="button" className="link" onClick={() => mobile.current?.close()}>Close</button>
          </div>
          <nav aria-label="Mobile" className="flex-1">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-cream/12">
                  <div className="flex items-center justify-between">
                    <Link href={l.href} onClick={() => mobile.current?.close()} aria-current={isActive(l.href) ? "page" : undefined} className={`flex-1 py-4 font-display text-2xl font-semibold ${isActive(l.href) ? "text-tan" : ""}`}>{l.label}</Link>
                    {l.menu && (
                      <button type="button" aria-expanded={menu === l.menu} aria-label={`Show ${l.label} list`} onClick={() => setMenu(menu === l.menu ? null : l.menu!)} className="h-12 w-12 cursor-pointer text-2xl text-tan">{menu === l.menu ? "−" : "+"}</button>
                    )}
                  </div>
                  {l.menu && menu === l.menu && (
                    <ul className="fade-up pb-3">
                      {menus[l.menu].map((m) => <li key={m.href}><Link href={m.href} onClick={() => mobile.current?.close()} className="block py-2 text-cream/75">{m.label}</Link></li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6" onClick={() => mobile.current?.close()}>
            <ConsultButton variant="light" className="w-full" />
          </div>
        </div>
      </dialog>
    </>
  );
}
