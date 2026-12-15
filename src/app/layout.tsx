import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { introBootScript } from "@/lib/intro";
import { themeBootScript } from "@/lib/theme";
import { IntroGate } from "@/components/intro/IntroGate";
import { ThemeCord } from "@/components/theme/ThemeCord";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { CtaBlock } from "@/components/contact/CtaBlock";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-d", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-b", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-m", display: "swap" });

const fullTitle = `${site.name} — ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: fullTitle, template: `%s — ${site.shortName}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: fullTitle,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0f11",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="bg-bg text-fg antialiased">
        <noscript>
          <style>{`#intro{display:none!important}body{overflow:auto!important}`}</style>
        </noscript>
        <IntroGate />
        <SkipLink />
        <SmoothScroll />
        <ContactProvider>
          <Navbar />
          <ThemeCord />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <CtaBlock />
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}