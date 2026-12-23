import type { Metadata } from "next";
import { Arrow } from "@/components/Buttons";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon, type IconName } from "@/components/Icons";
import { Figure } from "@/components/Motion";
import { PageHead } from "@/components/PageHead";
import { emirates, studio } from "@/content/studio";

export const metadata: Metadata = { title: "Contact", description: "Book an interior design consultation in Dubai, Abu Dhabi, Sharjah and across the UAE." };

export default function Contact() {
  const ways: [IconName, string, string, string?][] = [
    ["mail", "Email", studio.email, `mailto:${studio.email}`],
    ["phone", "Phone", studio.phone, `tel:${studio.phone.replace(/\s/g, "")}`],
    ["pin", "Studio", studio.address],
    ["clock", "Hours", studio.hours],
  ];
  return (
    <>
      <PageHead tag="Contact us" title="Let’s talk about your space" text="Send your brief or reach us directly. A first conversation is the best place to start." />
      <section id="enquiry" className="wrap section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ul className="space-y-3">
            {ways.map(([icon, label, value, href]) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-beige text-cocoa"><Icon name={icon} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs text-muted">{label}</span><span className="block break-words font-semibold">{value}</span></span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-2xl bg-white/70 p-4";
              return <li key={label}>{href ? <a href={href} className={`${cls} transition-colors hover:bg-beige`}>{inner}<Arrow /></a> : <div className={cls}>{inner}</div>}</li>;
            })}
          </ul>
          <Figure src="/images/villa-family.jpg" alt="Modern family villa in evening light" sizes="(min-width:1024px) 32rem, 100vw" className="mt-5 aspect-[4/3] rounded-2xl" />
          <p className="mt-5 text-sm text-muted">We design for {emirates.map((e) => e.name).join(", ")}.</p>
        </div>
        <div className="self-start rounded-3xl bg-beige p-6 sm:p-10 lg:col-span-7"><EnquiryForm /></div>
      </section>
    </>
  );
}
