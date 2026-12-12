import type { Metadata } from "next";
import { IBM_Plex_Mono, Source_Serif_4, Space_Grotesk } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const display = Space_Grotesk({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://rohanahire.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rohan Ahire | Websites for service businesses",
  description:
    "Rohan Ahire designs and builds clear, fast websites for service businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rohan Ahire | Websites for service businesses",
    description: "Clear websites that make a good business easy to choose.",
    type: "website",
    url: siteUrl,
    siteName: "Rohan Ahire",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rohan Ahire | Websites for service businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohan Ahire | Websites for service businesses",
    description: "Clear websites that make a good business easy to choose.",
    images: ["/og.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  jobTitle: site.role,
  description: site.tagline,
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "Website design",
    "Web development",
    "Conversion-focused content structure",
    "Next.js",
    "TypeScript",
    "Python",
    "Polars",
    "Rust",
    "React Native",
    "Quantitative trading",
    "Chess engines",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="grain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
