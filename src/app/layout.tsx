import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Manrope } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactDock } from "@/components/contact-dock"
import { Providers } from "@/components/providers"
import { CookieBanner } from "@/components/cookie-banner"
import { consentScript } from "@/lib/consent-script"
import { site } from "@/content/site"

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Quality Care – Emergency Care & Life Support Training in Kenya", template: "%s | Quality Care" },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
    images: [{ url: "/images/training-hands-on-equipment.jpg", width: 2000, height: 1333, alt: "Quality Care trainees practising with resuscitation equipment" }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#14154f" }

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.legalName,
  alternateName: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/brand/quality-care-mark.png`,
  email: site.emails[0],
  telephone: site.phones.map((p) => p.display),
  address: { "@type": "PostalAddress", postOfficeBoxNumber: "28369", postalCode: "00200", addressLocality: "Nairobi", addressCountry: "KE" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the head script may add data-consent-set to <html> before React loads.
    <html lang="en-KE" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-sm bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ContactDock />
          <CookieBanner />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
