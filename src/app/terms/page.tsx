import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Terms() {
  return <Legal title="Terms of use" sections={[
    ["Website content", "Content is provided for general information and does not constitute an offer or contract. Design services are governed by a separate written agreement."],
    ["Visualisations", "Project images are AI-generated concept visualisations. They do not depict completed work, and materials or views shown are indicative only."],
    ["Intellectual property", "Text, drawings, graphics and design on this website may not be reproduced without written permission."],
    ["Liability", "While care is taken to keep information accurate, no warranty is given and reliance is at your own discretion."],
    ["Governing law", "To be confirmed with legal counsel for the emirate in which the company is registered."],
  ]} />;
}
