import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected work, concepts and digital solutions from Gondal Digital Agency.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
