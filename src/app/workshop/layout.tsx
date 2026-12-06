import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/growth-high-level",
  },
};

export default function WorkshopRedirectLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
