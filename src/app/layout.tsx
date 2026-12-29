import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const serif = localFont({
  src: "../../public/fonts/source-serif-4-latin.woff2",
  variable: "--source-serif",
  weight: "200 900",
});

const sans = localFont({
  src: "../../public/fonts/source-sans-3-latin.woff2",
  variable: "--source-sans",
  weight: "200 900",
});

// Social preview links need absolute URLs. Vercel sets the production domain; locally it's the dev server.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3200";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kuheli Begum · Software developer",
    template: "%s · Kuheli Begum",
  },
  description:
    "Kuheli Begum is an MCA student at CHRIST University, Bengaluru, building full-stack, cloud and AI projects: CostLens, VoiceNav, CreditLens and more.",
  openGraph: {
    type: "website",
    siteName: "Kuheli Begum",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f6effd",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip button primary">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
