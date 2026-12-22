import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://gondaldigitalagency.com"),
  title: {
    default: "Gondal Digital Agency | Innovating Today. Building Tomorrow.",
    template: "%s | Gondal Digital Agency"
  },
  description: "Technology, cloud, AI and digital solutions for ambitious businesses.",
  openGraph: {
    title: "Gondal Digital Agency",
    description: "Innovating Today. Building Tomorrow.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
