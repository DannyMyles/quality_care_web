import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Quality Care website uses cookies and similar technologies.",
  alternates: { canonical: "/cookie-policy/" },
}

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      image="/images/courses/first-aid/01.jpg"
      title="Cookie Policy"
      updated="29 November 2026"
      intro={
        <p>
          This policy explains how the {site.name} website uses cookies and similar technologies, and the choices you have. In short: we don&apos;t use cookies to track you, and third-party services only load when you choose to use them.
        </p>
      }
      sections={[
        {
          id: "what-are-cookies",
          title: "What cookies are",
          body: (
            <p>
              Cookies are small text files that a website saves in your browser. Similar technologies, such as your browser&apos;s local storage, work in much the same way. They can be used to make a site work, to remember your choices, or to track your visits across sites.
            </p>
          ),
        },
        {
          id: "our-cookies",
          title: "Cookies we use",
          body: (
            <>
              <p><strong>We don&apos;t set any cookies of our own.</strong> In particular, this website has:</p>
              <ul>
                <li>no analytics or visitor-tracking cookies;</li>
                <li>no advertising or social media cookies;</li>
                <li>no cookies when you send an enquiry or an enrolment request.</li>
              </ul>
              <p>Our fonts and images are served from this website itself, so loading a page doesn&apos;t contact Google Fonts or other font services.</p>
            </>
          ),
        },
        {
          id: "your-choice",
          title: "Your choice",
          body: (
            <>
              <p>
                On your first visit we ask whether you accept optional cookies. <strong>Accept all</strong> lets third-party content such as Google Maps load by itself. <strong>Essential only</strong> keeps it off until you ask for it, for example by pressing &ldquo;Show map&rdquo;, which loads the map for that visit only.
              </p>
              <p>
                We remember your answer in your browser&apos;s local storage (under the name <code>qc-cookie-consent</code>), so we don&apos;t ask on every page. It stays on your device and isn&apos;t sent to us. You can change your mind at any time with <strong>Cookie settings</strong> at the bottom of every page.
              </p>
            </>
          ),
        },
        {
          id: "third-parties",
          title: "Third-party services",
          body: (
            <>
              <p>Some features use services run by other companies. They only load when you choose to use them:</p>
              <ul>
                <li>
                  <strong>Google Maps</strong> on our Contact page loads by itself only if you accepted cookies; otherwise only when you press &ldquo;Show map&rdquo;. Google may then set cookies under the{" "}
                  <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Google cookie policy</a>.
                </li>
                <li>
                  <strong>WhatsApp</strong>: our chat button opens WhatsApp in a new window or app. Nothing from WhatsApp loads on our pages until you choose an option.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "control",
          title: "Controlling cookies",
          body: (
            <p>
              You can block or delete cookies and local storage in your browser&apos;s settings. Because our own pages don&apos;t depend on cookies, the site keeps working if you block them. Only the Google map needs them. To withdraw consent, choose <strong>Essential only</strong> in Cookie settings, then clear this site&apos;s data in your browser.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: (
            <p>
              If we start using cookies, for example to measure visits, we&apos;ll update this policy first and ask for your consent where the law requires it. Questions? Email{" "}
              <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>. See also our <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
          ),
        },
      ]}
    />
  )
}
