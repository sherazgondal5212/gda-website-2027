import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Solutions",
  description:
    "Explore products and digital solutions from Gondal Digital Agency built to help businesses work smarter.",
  alternates: {
    canonical: "/products",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
