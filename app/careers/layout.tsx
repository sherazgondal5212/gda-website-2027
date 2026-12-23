import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities and grow with Gondal Digital Agency across technology, AI, software and digital services.",
  alternates: {
    canonical: "/careers",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
