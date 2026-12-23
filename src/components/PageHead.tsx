import type { CSSProperties, ReactNode } from "react";

/** The cocoa band that opens every inner page and carries the header. */
export function PageHead({ tag, title, text, children }: { tag: string; title: ReactNode; text?: string; children?: ReactNode }) {
  return (
    <section className="bg-cocoa text-cream">
      <div className="wrap pb-12 pt-32 lg:pb-16 lg:pt-40">
        <span className="pill fade-up">{tag}</span>
        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="h1 fade-up lg:col-span-7" style={{ "--d": "0.1s" } as CSSProperties}>{title}</h1>
          <div className="fade-up text-cream/80 lg:col-span-4 lg:col-start-9" style={{ "--d": "0.2s" } as CSSProperties}>
            {text && <p>{text}</p>}
            {children && <div className="mt-5">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
