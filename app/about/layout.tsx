import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gondal Digital Agency, our approach, capabilities and how we help businesses build what comes next.",
  alternates: {
    canonical: "/about",
  },
};

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
