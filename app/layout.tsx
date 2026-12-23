import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

const GA_MEASUREMENT_ID = "G-2FTWY1ZT02";

export const metadata: Metadata = {
  metadataBase: new URL("https://gondaldigitalagency.com"),
  verification: {
    google: "frBVi3OU0YN5CBIwEM2acOayGYHpV03i2tZalNekPLc",
  },
  title: {
    default: "Gondal Digital Agency | Innovating Today. Building Tomorrow.",
    template: "%s | Gondal Digital Agency",
  },
  description:
    "Technology, cloud, AI and digital solutions for ambitious businesses.",
  openGraph: {
    title: "Gondal Digital Agency",
    description: "Innovating Today. Building Tomorrow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />

        {/* Vercel Analytics */}
        <Analytics />

        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
