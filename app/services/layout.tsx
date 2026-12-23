import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore cloud, AI, cybersecurity, software, digital marketing and 20 service departments from Gondal Digital Agency.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
