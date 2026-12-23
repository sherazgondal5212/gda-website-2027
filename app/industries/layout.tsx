import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "See how Gondal Digital Agency supports businesses across industries with technology, AI, cloud and digital growth solutions.",
  alternates: {
    canonical: "/industries",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
