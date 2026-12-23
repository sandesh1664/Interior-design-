import Link from "next/link";
import { ConsultButton, LinkButton } from "./Buttons";
import { Icon, type IconName } from "./Icons";
import { Figure, Reveal } from "./Motion";

export function SectionHead({ tag, title, text, children }: { tag: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-10">
      <span className="pill">{tag}</span>
      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="h2 max-w-xl">{title}</h2>
        {(text || children) && (
          <div className="max-w-sm lg:border-l lg:border-ink/15 lg:pl-7">
            {text && <p className="text-sm text-muted">{text}</p>}
            {children && <div className={text ? "mt-4" : ""}>{children}</div>}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export function IconStats({ items }: { items: { icon: IconName; value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-y-7 lg:grid-cols-4">
      {items.map((s) => (
        <li key={s.label} className="flex items-center gap-3 sm:gap-4 lg:border-l lg:border-ink/12 lg:pl-7 lg:first:border-l-0 lg:first:pl-0">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-beige text-cocoa sm:h-14 sm:w-14"><Icon name={s.icon} /></span>
          <span>
            <span className="block font-display text-3xl font-semibold leading-none">{s.value}</span>
            <span className="mt-1.5 block text-xs leading-snug text-muted">{s.label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="wrap pb-20">
      <div className="grid overflow-hidden rounded-3xl bg-cocoa text-cream lg:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-14">
          <h2 className="h2">Let’s design a space that feels like you.</h2>
          <p className="mt-4 max-w-md text-cream/80">Tell us about your home or business and we will suggest a clear first step.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ConsultButton variant="light" />
            <LinkButton href="/projects" variant="outline">Explore Projects</LinkButton>
          </div>
        </div>
        <Figure src="/images/suite.jpg" alt="Warm bedroom suite with fluted timber wall" sizes="(min-width:1024px) 60vw, 130vw" className="min-h-72" />
      </div>
    </section>
  );
}

export function ProjectCard({ href, src, alt, title, meta, sizes = "(min-width:768px) 40rem, 100vw", ratio = "aspect-[16/10]" }: { href: string; src: string; alt: string; title: string; meta: string; sizes?: string; ratio?: string }) {
  return (
    <article className="group">
      <Link href={href} tabIndex={-1} aria-hidden="true"><Figure src={src} alt={alt} sizes={sizes} className={`rounded-2xl ${ratio}`} /></Link>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="!text-base sm:!text-lg"><Link href={href}>{title}</Link></h3>
          <p className="text-xs text-muted">{meta}</p>
        </div>
        <Link href={href} className="btn btn-dark btn-sm flex-none" aria-label={`View ${title}`}>View Project <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
