import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Gondal Digital Agency to discuss your project, technology needs or digital growth goals.",
  alternates: {
    canonical: "/contact",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
