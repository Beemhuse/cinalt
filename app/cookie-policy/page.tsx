import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { LegalDocument, type LegalSection } from "@/components/legal-document";
import { CookieSettingsButton } from "@/components/cookie-consent";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Cinalt Resources website uses cookies and similar browser storage, the types of cookies, and how to reject them.",
};

const sections: LegalSection[] = [
  {
    id: "about-this-notice",
    title: "Prime Atlantic Limited’s Cookies Policy",
    blocks: [
      <p key="a">This Cookie Notice explains how we use cookies and the choices you have. Except as otherwise stated in this notice, the relevant company’s privacy notice, which can be found on our <Link href="/privacy-policy/">website</Link> (“Privacy Notice”), will apply to our processing of the data that we collect via cookies including your rights regarding your personal data.</p>,
    ],
  },
  {
    id: "what-are-cookies",
    title: "What are cookies?",
    blocks: [
      "Cookies are small packets of information stored by your browser when you visit certain sites, including our site. Cookies are generally used by sites to improve your user experience by enabling that site to ‘remember’ you, either strictly for the duration of your visit (using a “Session” cookie which is erased when you close your browser) or for repeat visits (using a “Permanent” cookie).",
      <p key="b">Please be advised that in some countries data such as cookie IDs and IP-/MAC- addresses are considered to be personal data. To the extent we process such data that is considered personal data, this will be done in accordance with our <Link href="/privacy-policy/">Privacy Notice</Link>.</p>,
    ],
  },
  {
    id: "third-parties",
    title: "Third Parties and Information Sharing",
    blocks: [
      "Our sites may include links to third party sites, plug-ins and applications. Using these facilities may allow third parties to collect or share data about you. Where you have opted-in to Functional Cookies, Performance Cookies and Targeting Cookies, it may be possible for third party sites to track your browsing behaviour when you leave our site. You are able to opt-out of these cookies at any time. For more information on these cookies, you can access granular details relating to each of the cookies, the categories, descriptions, types (first or third party) and lifespans.",
      <p key="c">For help and advice on how to do this, please follow the instructions in the <a href="#reject-cookies">‘How to reject cookies’</a> section below.</p>,
    ],
  },
  {
    id: "types-of-cookies",
    title: "Types of cookies we use",
    blocks: [
      "Our site uses the following types of cookies:",
      { sub: "Strictly Necessary Cookies", body: ["These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms. You can set your browser to block or alert you about these cookies, but some parts of the site will not then work. These cookies do not store any personal data."] },
      { sub: "Functional Cookies", body: ["These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third party providers whose services we have added to our pages. If you do not allow these cookies then some or all of these services may not function properly."] },
      { sub: "Performance Cookies", body: ["These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous. If you do not allow these cookies we will not know when you have visited our site, and will not be able to monitor its performance."] },
      { sub: "Targeting Cookies", body: ["These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store directly personal data but are based on uniquely identifying your browser and internet device. If you do not allow these cookies, you will experience less targeted advertising."] },
    ],
  },
  {
    id: "reject-cookies",
    title: "How to reject cookies",
    blocks: [
      "If you don’t want to receive cookies, you can update your settings in our cookie management portal here:",
      <p key="s"><CookieSettingsButton className="button button-primary">Cookies Settings <span aria-hidden="true">⚙</span></CookieSettingsButton></p>,
      "You can click on the Cookies Settings tab at the bottom page of our website to update your preferences. Alternatively, you can also alter your browser settings. The procedure for doing so varies from one browser application to another. If you wish to reject cookies from our site, but wish to accept those from other sites, you may choose the option in your browser settings to receive a notice before a cookie is stored on your device.",
      "By disabling cookies, you may be prevented from accessing some features of our site or certain content or functionality may not be available.",
    ],
  },
  {
    id: "cookies-list",
    title: "Cookies List",
    blocks: [
      "This website does not currently set any cookies. It stores the items below in your browser’s storage, which work in a similar way to cookies.",
      <div key="t" className="legal-table-wrap">
        <table className="legal-table">
          <thead><tr><th>Name</th><th>Category</th><th>Type</th><th>Lifespan</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><code>cinalt-preloaded</code></td><td>Strictly necessary</td><td>First party (session storage)</td><td>Until you close the browser tab</td><td>Remembers that the loading screen has already been shown, so it is not repeated on every page. Stores no personal data.</td></tr>
            <tr><td><code>cinalt-cookie-consent</code></td><td>Strictly necessary</td><td>First party (local storage)</td><td>12 months, then you are asked again</td><td>Remembers your cookie choices so the cookie banner is not shown on every visit. Stores no personal data.</td></tr>
          </tbody>
        </table>
      </div>,
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero eyebrow="Cookies" title="Cookie Policy" description="How we use cookies and similar browser storage on this website, and the choices you have." image="/images/laboratory.webp" />
      <LegalDocument
        owner="Cinalt Resources Limited"
        summary={<p>Read together with our <Link href="/privacy-policy/">Website Privacy Notice</Link>, which covers your rights regarding your personal data.</p>}
        sections={sections}
        aside={<div className="legal-contact"><span className="detail-label">Questions about cookies</span><a href="mailto:pagdpo@primeatlanticnigeria.com">pagdpo@primeatlanticnigeria.com</a></div>}
      />
    </>
  );
}
