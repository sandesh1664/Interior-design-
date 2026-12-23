import { PageHead } from "./PageHead";

export function Legal({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <div>
      <PageHead tag="Legal" title={title} />
      <div className="wrap py-20">
      <div className="mx-auto max-w-3xl">
        <p className="rounded-xl border border-dashed border-cocoa/40 p-4 text-sm text-muted">Draft template. Have this reviewed by a qualified legal adviser and add the registered company details before publishing.</p>
        {sections.map(([h, t]) => (
          <section key={h} className="mt-10 border-t border-ink/10 pt-8">
            <h2 className="h3">{h}</h2>
            <p className="mt-4 opacity-75">{t}</p>
          </section>
        ))}
      </div>
      </div>
    </div>
  );
}
