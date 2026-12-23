import { ConsultButton, LinkButton } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-cocoa px-6 pt-28 text-center text-cream">
      <div>
        <span className="pill">Error 404</span>
        <h1 className="h1 mt-5">We couldn’t find that page</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><LinkButton href="/" variant="light">Back to home</LinkButton><ConsultButton variant="outline" /></div>
      </div>
    </section>
  );
}
