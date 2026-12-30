import type { Metadata } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { CardEffects, Navigation } from "@/components/shell";
import { profile } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const description =
  "Darshan R is a software development engineer in Bengaluru. Explore DevRank, ImpactLens, and the engineering behind both projects.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Darshan R · Software Development Engineer",
    template: "%s · Darshan R",
  },
  description,
  applicationName: "Darshan R",
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Darshan R · Software Development Engineer",
    description,
    siteName: "Darshan R",
    type: "website",
    locale: "en_IN",
    url: "/",
    images: [
      {
        url: "/assets/social-card.png",
        width: 1200,
        height: 630,
        alt: "Darshan R, Software Development Engineer, with DevRank and ImpactLens.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

const prepareTheme = `try{document.documentElement.dataset.theme=localStorage.getItem("darshan-portfolio-theme")==="light"?"light":"dark"}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <Script id="portfolio-theme" strategy="beforeInteractive">
          {prepareTheme}
        </Script>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        {children}
        <CardEffects />
      </body>
    </html>
  );
}
