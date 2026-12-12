import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Onest } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const word = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const ui = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://rohanahire.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rohan Ahire — Full-stack · AI engineer",
  description:
    "Full-stack and AI engineer at Pattern. Selected work: Recoup, Pointer, Scoutline, Multibagger, Flaggo. Open to remote roles.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rohan Ahire — Full-stack · AI engineer",
    description: "Seven projects you can run in the browser, plus three years of work at Pattern.",
    type: "website",
    url: siteUrl,
    siteName: "Rohan Ahire",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rohan Ahire — Full-stack · AI engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohan Ahire — Full-stack · AI engineer",
    description: "Seven projects you can run in the browser, plus three years of work at Pattern.",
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
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Stripe",
    "Model Context Protocol",
    "LLM agents",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${word.variable} ${ui.variable} ${code.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
