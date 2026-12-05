import type { Metadata } from "next";
import type { ReactNode } from "react";
import { consultationConfig } from "@/lib/consultation";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: consultationConfig.title,
  },
  description: consultationConfig.description,
  alternates: {
    canonical: consultationConfig.path,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.domain}${consultationConfig.path}`,
    title: consultationConfig.title,
    description: consultationConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: consultationConfig.title,
    description: consultationConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ConsultationLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <div className="consult-theme">{children}</div>;
}
