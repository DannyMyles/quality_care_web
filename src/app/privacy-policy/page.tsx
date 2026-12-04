import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Quality Care collects, uses and protects personal data under the Kenya Data Protection Act, 2019.",
  alternates: { canonical: "/privacy-policy/" },
}

const Email = () => <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      image="/images/courses/pals/01.jpg"
      title="Privacy Policy"
      updated="29 November 2026"
      intro={
        <p>
          {site.legalName} (&ldquo;Quality Care&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal data we collect through this website, why we collect it, and the rights you have under the Kenya Data Protection Act, 2019.
        </p>
      }
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>{site.legalName} is the data controller for personal data collected through this website. You can reach us at:</p>
              <ul>
                <li>Postal address: {site.postal}</li>
                <li>Email: <Email /> or <a href={`mailto:${site.emails[1]}`}>{site.emails[1]}</a></li>
                <li>Phone: {site.phones.map((p) => p.display).join(" or ")}</li>
              </ul>
            </>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>We only collect the personal data you choose to give us, mainly through our enquiry form:</p>
              <ul>
                <li>your name and email address;</li>
                <li>your phone number and organisation, if you provide them;</li>
                <li>the course or service you are interested in, and your message.</li>
              </ul>
              <p>
                If you call or email us, we receive the details you share in that conversation. Like most websites, our hosting provider may also record basic technical information (such as your IP address, browser type and the pages requested) to keep the site secure and working.
              </p>
              <p>We do not use advertising or analytics cookies on this website. See our <Link href="/cookie-policy/">Cookie Policy</Link>.</p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use your data",
          body: (
            <>
              <p>We use your personal data to:</p>
              <ul>
                <li>respond to your enquiry and give you information about our courses and services;</li>
                <li>arrange training you ask us about, including any steps before booking;</li>
                <li>keep records required for our business and legal obligations;</li>
                <li>protect our website against misuse and spam.</li>
              </ul>
              <p>
                We process this data because you have asked us to (your consent and steps you request before entering into an agreement with us), and for our legitimate interest in running and securing our website. We will not send you marketing messages unless you ask us to.
              </p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          body: (
            <>
              <p>We do not sell or rent your personal data. We share it only where needed to provide our services:</p>
              <ul>
                <li>Enquiries sent through this website are stored in Quality Care&apos;s own business management system, which is hosted for us by our technology provider under our instructions.</li>
                <li>Our email and website hosting providers handle messages and site traffic on our behalf.</li>
                <li>Our Contact page can show a map from Google Maps. It loads only if you accept cookies or choose to show it; Google may then collect information under its own privacy policy.</li>
                <li>If you contact us through WhatsApp, your messages are handled by WhatsApp under its own privacy policy.</li>
                <li>We may disclose information where the law requires us to.</li>
              </ul>
            </>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: (
            <p>
              We keep enquiry details only for as long as we need them to respond to you and provide any training you book, and for as long as the law requires us to keep business records. After that we delete or anonymise them.
            </p>
          ),
        },
        {
          id: "security",
          title: "How we protect it",
          body: (
            <p>
              This website uses an encrypted (HTTPS) connection, and access to enquiries in our system is limited to authorised Quality Care staff. No method of transmission or storage is completely secure, but we take reasonable steps to protect your personal data.
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <>
              <p>Under the Data Protection Act, 2019 you have the right to:</p>
              <ul>
                <li>be informed of how your personal data is used;</li>
                <li>access the personal data we hold about you;</li>
                <li>object to the processing of all or part of your personal data;</li>
                <li>have false or misleading data corrected;</li>
                <li>have false, misleading or unlawfully processed data deleted.</li>
              </ul>
              <p>
                To exercise any of these rights, email <Email />. If you are not satisfied with our response, you may complain to the{" "}
                <a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">Office of the Data Protection Commissioner</a>.
              </p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: <p>This website is intended for adults and organisations. If you are under 18, please ask a parent or guardian to contact us on your behalf.</p>,
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated. See also our <Link href="/terms-of-use/">Terms of Use</Link>.
            </p>
          ),
        },
      ]}
    />
  )
}
