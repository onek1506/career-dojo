import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import ThemeInit from "@/components/ThemeInit";
import { AuthProvider } from "@/lib/supabase/AuthProvider";
import { SITE_URL } from "@/lib/site-url";

// Also marks the installed app (home-screen / standalone) with a class before
// first paint, so CSS can drop web-only parts like the marketing sections.
const ROOT_ROUTING_SCRIPT = `(function(){try{
if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone){document.documentElement.classList.add('is-app');}
if(location.pathname!=='/')return;
var h=location.hash;
if(h&&(h.indexOf('access_token=')>-1||h.indexOf('error=')>-1)){location.replace('/auth/callback'+h);return;}
var p=JSON.parse(localStorage.getItem('career_dojo_profile')||'null');
if(p&&p.onboardingCompletedAt){location.replace('/home');}
}catch(e){}})();`;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Career Dojo", template: "%s | Career Dojo" },
  description:
    "Kostenlose Vorbereitung auf Finance-Interviews: Accounting, Bewertung, M&A und LBO in kurzen Lektionen, mit Wiederholung zur richtigen Zeit.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Career Dojo",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Synchronously apply the saved theme before the first paint to
            avoid a dark→light flash for light-mode users. The script is
            inlined in the server-rendered HTML and runs during HTML parse,
            so it executes before React hydrates. Keep this body small. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('career-dojo-progress');if(!s)return;var d=JSON.parse(s);if(d&&d.theme==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
        {/* Root routing before first paint, only on "/": magic-link hashes
            that fell back to the Site URL go to /auth/callback; returning
            learners skip the landing page and go to /home. Lives here, not
            in the page body, so React never renders a <script> on the client. */}
        <script dangerouslySetInnerHTML={{ __html: ROOT_ROUTING_SCRIPT }} />
      </head>
      <body
        className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text-primary)]"
        suppressHydrationWarning
      >
        <ThemeInit />
        <ServiceWorkerRegister />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
