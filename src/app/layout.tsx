import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ProjectNavigation } from "@/components/ProjectTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/Theme";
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
};

// Run before the first paint. Only the selected theme's artwork should load.
const initTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem('theme'); } catch {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  const root = document.documentElement;
  root.dataset.theme = theme;
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = getComputedStyle(root).getPropertyValue('--rail').trim();
  document.head.append(meta);
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        {/* The five project miniatures are painted on white. Fade just the paper at night. */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="project-paper" colorInterpolationFilters="sRGB">
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 -4 -4 11.88 0" />
          </filter>
        </svg>
        <a href="#main" className="skip button primary">Skip to content</a>
        <ThemeProvider>
          <ProjectNavigation />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
