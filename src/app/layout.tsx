import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { ConsultationProvider } from "@/components/Consultation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/Motion";
import { studio } from "@/content/studio";

export const metadata: Metadata = {
  title: { default: `${studio.name} — Interior Design for Modern Living in the UAE`, template: `%s — ${studio.name}` },
  description: "Interior architecture and design for villas, penthouses, majlis, hospitality and workplaces across Dubai, Abu Dhabi, Sharjah and the UAE.",
};
export const viewport: Viewport = { themeColor: "#60392a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="label fixed left-3 top-3 z-[100] -translate-y-24 rounded-lg bg-cocoa-deep px-4 py-3 text-cream focus:translate-y-0">Skip to content</a>
        <MotionRoot>
          <ConsultationProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </ConsultationProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
