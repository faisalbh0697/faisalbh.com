import type { Metadata } from "next";
import type { ReactNode } from "react";
import { consultationConfig } from "@/lib/consultation";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: consultationConfig.title,
  },
  description: consultationConfig.description,
  keywords: [
    "1:1 growth consultation",
    "ecommerce consultation Bangladesh",
    "Shopify consultation",
    "ads audit",
    "ecommerce leak map",
    "Faisal BH consultation",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: consultationConfig.path,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.domain}${consultationConfig.path}`,
    title: consultationConfig.title,
    description: consultationConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: "/images/consult-cover.jpg",
        width: 1400,
        height: 787,
        alt: "Book a 1:1 Growth Consultation with Faisal BH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: consultationConfig.title,
    description: consultationConfig.description,
    creator: siteConfig.twitter,
    images: ["/images/consult-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function ConsultationLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <div className="consult-theme">{children}</div>;
}
