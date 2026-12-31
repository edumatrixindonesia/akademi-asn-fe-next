import type { Metadata, Viewport } from "next";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Poppins } from "next/font/google";
import LeadSourceTracker from "@/components/shared/lead-source-tracker";
import WebVitalsReporter from "@/components/shared/web-vitals-reporter";
import { openGraphBase, organizationJsonLd, siteUrl } from "./shared-metadata";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  fallback: ["Arial", "sans-serif"],
  // Keep the first-paint font when Poppins arrives late on a slow connection.
  display: "optional",
  // Let CSS request fonts so preload bandwidth goes to the LCP image.
  preload: false,
  // Next.js 16.5 adds a resized Arial fallback; keep plain Arial so the first paint stays the same.
  adjustFontFallback: false,
});

// Konsultasi rotation no longer depends on regeneration (docs/adr/0004-konsultasi-redirect-route.md),
// so this only bounds how stale a page can get; it matches the region-service cache.
export const revalidate = 604800;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bimbel CPNS PPPK BUMN Terbaik",
    template: "%s | Akademi ASN",
  },
  description:
    "Persiapkan seleksi CPNS, PPPK, dan Rekrutmen Bersama BUMN bersama Akademi ASN. Tersedia kelas online & offline, materi terarah, latihan soal, tryout CAT, dan pendampingan tutor.",
  applicationName: "Akademi ASN",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: openGraphBase,
  // Title, description, and image are filled in from openGraph by Next.js.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#237DC1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="id" className={`${poppins.variable} h-full antialiased`}>
      {/* Unset in dev so local visits are not tracked. */}
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body className="min-h-full flex flex-col">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {children}
        <LeadSourceTracker />
        {gtmId && <WebVitalsReporter />}
      </body>
      {/* GA4 moves into GTM; load it directly only until GTM is set, so no
          pageview is lost or counted twice. */}
      {!gtmId && gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
