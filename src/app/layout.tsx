import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { COMPANY_PROFILE, CONTACT_DATA } from "@/data/company";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mudapediadigitalindonesia.com";

export const viewport: Viewport = {
  themeColor: "#03050A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_PROFILE.name} — Web3, Blockchain & Digital Agency`,
    template: `%s | ${COMPANY_PROFILE.name}`,
  },
  description: COMPANY_PROFILE.description,
  keywords: [
    "PT MUDAPEDIA Digital Indonesia",
    "MUDAPEDIA",
    "Web3 Indonesia",
    "Blockchain Indonesia",
    "Pengembangan Kripto",
    "Digital Agency Banyuwangi",
    "Solusi Desentralisasi",
  ],
  authors: [{ name: COMPANY_PROFILE.name }],
  creator: COMPANY_PROFILE.name,
  publisher: COMPANY_PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: COMPANY_PROFILE.name,
    title: `${COMPANY_PROFILE.name} — ${COMPANY_PROFILE.headline}`,
    description: COMPANY_PROFILE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_PROFILE.name} — ${COMPANY_PROFILE.headline}`,
    description: COMPANY_PROFILE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_PROFILE.name,
    url: SITE_URL,
    description: COMPANY_PROFILE.description,
    telephone: "+62-851-1983-6002",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Perum Gedong Blok D No. 5, Kertosari",
      addressLocality: "Banyuwangi",
      addressRegion: "Jawa Timur",
      postalCode: "68418",
      addressCountry: "ID",
    },
    openingHours: "Mo-Fr 08:00-16:00",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-851-1983-6002",
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    },
    knowsAbout: [
      "Web3",
      "Blockchain",
      "Cryptocurrency",
      "Digital Agency",
    ],
    slogan: COMPANY_PROFILE.headline,
    location: CONTACT_DATA.address,
  };

  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-obsidian text-ink-primary font-sans antialiased selection:bg-brand selection:text-white overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}