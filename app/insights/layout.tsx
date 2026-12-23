import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Read insights on technology, AI, cloud, cybersecurity and digital growth from Gondal Digital Agency.",
  alternates: {
    canonical: "/insights",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
