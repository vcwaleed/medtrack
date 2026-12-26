import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister";
import { StoreHydration } from "@/components/layout/StoreHydration";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OfflineBanner, Splash, Toast } from "@/components/layout/AppChrome";
import { branches, hospital } from "@/data/mock";
import { seoKeywords, siteUrl } from "@/lib/seo";
import { t } from "@/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: t("meta.title"), template: t("meta.titleTemplate") },
  description: t("meta.description"),
  keywords: seoKeywords,
  authors: [{ name: t("meta.authorName"), url: t("meta.authorUrl") }],
  creator: t("meta.creator"),
  publisher: t("meta.siteName"),
  applicationName: t("meta.appName"),
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: t("meta.title"),
    description: t("meta.description"),
    url: "/",
    siteName: t("meta.siteName"),
    locale: "en_PK",
    type: "website",
    images: [{ url: "/icon.svg", alt: t("meta.ogAlt") }],
  },
  twitter: {
    card: "summary_large_image",
    title: t("meta.title"),
    description: t("meta.description"),
    images: ["/icon.svg"],
  },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: t("meta.appName") },
};

export const viewport: Viewport = {
  themeColor: "#07303A",
  width: "device-width",
  initialScale: 1,
};

/** Hospital structured data for search engines (JSON-LD). */
const hospitalJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  name: hospital.name,
  description: t("meta.description"),
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  sameAs: [t("meta.authorUrl")],
  address: {
    "@type": "PostalAddress",
    addressLocality: hospital.city,
    addressCountry: "PK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  department: branches.map((branch) => ({
    "@type": "Hospital",
    name: `${hospital.name} — ${branch.name}`,
    telephone: branch.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: hospital.city,
      addressCountry: "PK",
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        {/* Mobile PWA shell: fixed 430px app column, centered on larger screens */}
        {/* Inline maxWidth: shell stays 430px even if a stale stylesheet is cached */}
        <div style={{ maxWidth: 430, width: "100%", marginInline: "auto", minHeight: "100dvh" }} className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-surface shadow-[0_0_60px_rgba(6,42,51,0.25)] ring-1 ring-teal-900/10">
          <Splash />
          <OfflineBanner />
          <Header />
          <main>{children}</main>
          <Footer />
          <Toast />
        </div>
        <ServiceWorkerRegister />
        <StoreHydration />
      </body>
    </html>
  );
}
