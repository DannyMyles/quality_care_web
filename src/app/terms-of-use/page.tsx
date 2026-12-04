import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Quality Care website.",
  alternates: { canonical: "/terms-of-use/" },
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      image="/images/courses/bls-acls/02.jpg"
      title="Terms of Use"
      updated="29 November 2026"
      intro={<p>These terms apply when you use the {site.name} website. By using the site you agree to them. If you do not agree, please do not use the site.</p>}
      sections={[
        {
          id: "about",
          title: "About this website",
          body: <p>This website is operated by {site.legalName}, {site.postal}. It gives information about our emergency care, life support, safety and organisational training services.</p>,
        },
        {
          id: "information",
          title: "Information on this site",
          body: (
            <>
              <p>
                We work to keep the information on this site accurate and up to date, but course content, availability and other details may change. Please contact us to confirm the current details of any course before making plans.
              </p>
              <p>
                Sending an enquiry through this website does not create a booking or a contract. A booking is confirmed only when we agree it with you directly.
              </p>
            </>
          ),
        },
        {
          id: "not-medical-advice",
          title: "Not a substitute for training or medical care",
          body: (
            <p>
              The information on this website is general and is not medical advice. It is not a substitute for completing a recognised training course or for professional medical care. <strong>In an emergency, call for emergency help immediately.</strong>
            </p>
          ),
        },
        {
          id: "intellectual-property",
          title: "Photos, logos and content",
          body: (
            <p>
              The text, photographs, logos and other content on this site belong to {site.legalName} or are used with permission. The American Heart Association name and marks belong to the American Heart Association, and client logos belong to their owners. Please do not copy or reuse content from this site without our written permission.
            </p>
          ),
        },
        {
          id: "acceptable-use",
          title: "Using the site responsibly",
          body: (
            <>
              <p>When using this site you agree not to:</p>
              <ul>
                <li>send false, misleading or unlawful information through our forms;</li>
                <li>try to interfere with the site, its security or its availability;</li>
                <li>use automated tools to send messages or collect content from the site.</li>
              </ul>
            </>
          ),
        },
        {
          id: "links",
          title: "Links to other websites",
          body: <p>This site may link to other websites and services, such as Google Maps and WhatsApp. We are not responsible for the content or privacy practices of those sites.</p>,
        },
        {
          id: "liability",
          title: "Our liability",
          body: (
            <p>
              To the extent permitted by law, {site.legalName} is not liable for any loss arising from your use of, or reliance on, this website. Nothing in these terms limits any rights you have under Kenyan law that cannot be excluded.
            </p>
          ),
        },
        {
          id: "privacy",
          title: "Privacy",
          body: <p>How we handle personal data is explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>,
        },
        {
          id: "law",
          title: "Governing law",
          body: <p>These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction over any dispute arising from them.</p>,
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <p>
              Questions about these terms? Email <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> or call <a href={site.phones[0].href}>{site.phones[0].display}</a>.
            </p>
          ),
        },
      ]}
    />
  )
}
