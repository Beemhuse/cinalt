import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  ["What is this Privacy Notice for?", "CINALT Resources Limited (referred to as “CINALT”, “the Company” or “we”) values your personal data and is committed to protecting your privacy when you interact with us. This notice explains how we collect, use, manage and transfer personal data, and how you can update your information and exercise your rights."],
  ["Personal data we collect", "We collect information you provide, such as your name, email address and telephone number, when you request information, complete a form, apply for employment or subscribe to communications. We may also collect technical information about your visit, including your IP address and the pages viewed, to help us understand and improve the website."],
  ["How we use personal data", "We may use personal data to communicate with you, provide information about our products and services, respond to enquiries or purchase orders, process employment applications for companies in the Prime Atlantic Group, fulfil contractual obligations and comply with applicable laws."],
  ["Consent", "Where processing is based on consent, we seek that consent when we collect the information. You may withdraw consent at any time. Withdrawal does not affect processing that took place lawfully before consent was withdrawn."],
  ["Sharing and transfers", "We limit disclosure of personal data. We do not sell or trade personal data for data mining or third-party marketing. We may share it with Prime Atlantic Group companies and service providers working for the Group, subject to appropriate data protection measures. Information may be transferred outside Nigeria in line with applicable data protection law."],
  ["Security and retention", "We use technological and organisational procedures to protect personal data and require staff and service providers acting on our behalf to follow appropriate standards. We retain information only for as long as needed for the purposes described in this notice or as required by law, then destroy it securely."],
  ["Your rights", "You may request access to or correction of your personal data, withdraw consent, object to automated decision-making, request deletion or restriction where applicable, and ask for information about specific processing. You may also complain to the Nigeria Data Protection Commission if you believe your privacy rights have been violated."],
  ["Changes to this notice", "We may update this notice in response to changes in technology or regulatory requirements. The latest version will be published on this website."],
  ["Contact and communication", "For more information or to contact the Data Protection Officer, write to CINALT Resources Limited, 1st/2nd Floor, TCF Tower, 33 Adeola Hopewell Street, Victoria Island, Lagos, Nigeria, or email pagdpo@primeatlanticnigeria.com."],
];

export default function PrivacyPage() {
  return <><PageHero eyebrow="Privacy" title="Privacy Policy" description="How CINALT handles personal data when you interact with our website and services." /><section className="section privacy-section"><div className="shell privacy-layout"><aside><p className="eyebrow">CINALT RESOURCES LIMITED</p><p>Effective notice for website visitors, customers, suppliers and job applicants.</p></aside><div className="privacy-content">{sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}</div></div></section></>;
}
