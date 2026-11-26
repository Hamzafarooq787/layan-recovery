import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Header, Footer, FloatingContacts } from "./site";
import { phone } from "./content";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#131f33",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://layan-recovery.vercel.app"),
  icons: { icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48" }, { url: "/icon.png", type: "image/png", sizes: "512x512" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  title: "Car Recovery & Towing in Sheffield | Layan Recovery",
  description: `Layan Recovery provides vehicle towing, breakdown recovery, jump starts and roadside assistance in Sheffield. Call ${phone}.`,
  twitter: { card: "summary_large_image", title: "Layan Recovery | Sheffield Roadside Help", images: ["https://layan-recovery.vercel.app/og-image-v2.jpg"] },
  openGraph: {
    title: "Layan Recovery | Sheffield Roadside Help",
    description: "Vehicle towing, breakdown recovery and roadside assistance in Sheffield.",
    type: "website",
    locale: "en_GB",
    images: [{ url: "https://layan-recovery.vercel.app/og-image-v2.jpg", width: 1200, height: 630, alt: "Layan Recovery — Sheffield vehicle recovery" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            window.dataLayer.push({
              'gtm.start': new Date().getTime(),
              event: 'gtm.js'
            });
          `}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W9VKTMVQ"
          strategy="afterInteractive"
        />
        <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:p-3" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <FloatingContacts />
      </body>
    </html>
  );
}
