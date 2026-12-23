import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { studio } from "@/content/studio";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return <Legal title="Privacy policy" sections={[
    ["What we collect", "When you submit an enquiry we receive your name, email address, optional phone number and the project information you choose to share."],
    ["How we use it", "Solely to respond to your enquiry and, if you proceed, to prepare a proposal. We do not sell personal information."],
    ["Sharing and retention", "Information may be processed by the service providers that host this website and deliver enquiries. It is kept only as long as needed for the purpose above or as required by law."],
    ["Your choices", `You may ask to access, correct or delete your information by writing to ${studio.email}.`],
    ["Cookies", "This website does not set advertising or analytics cookies. Update this section if analytics are added."],
  ]} />;
}
