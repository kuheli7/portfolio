import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Nothing_You_Could_Do } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// Display face: condensed, with ink traps at large sizes
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

// Text face, with tabular figures for the ledgers
const text = Instrument_Sans({
  variable: "--font-text",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Pen notes only
const pen = Nothing_You_Could_Do({
  variable: "--font-pen",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3400";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kuheli Begum · Full-stack developer",
    template: "%s · Kuheli Begum",
  },
  description:
    "Kuheli Begum is a full-stack and backend developer in Bengaluru, studying for an MCA at CHRIST University after an M.A. in Economics. CostLens, VoiceNav, App Review Battlecard and more.",
  openGraph: { type: "website", siteName: "Kuheli Begum", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f3f0e8",
};

// Restores the visitor's fruit before first paint, so the highlighter doesn't flash
const fruitScript = `try{var f=localStorage.getItem("fruit");if(f==="grape")document.documentElement.dataset.fruit="grape"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-fruit="mango" className={`${display.variable} ${text.variable} ${pen.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fruitScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
