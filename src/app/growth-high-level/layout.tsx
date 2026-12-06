import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { workshopConfig } from "@/lib/workshop";
import { siteConfig } from "@/lib/site";

const interDisplay = localFont({
  src: [
    {
      path: "../../../public/fonts/inter-display/InterDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter-display/InterDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter-display/InterDisplay-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter-display/InterDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/fonts/inter-display/InterDisplay-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: workshopConfig.title,
  },
  description: workshopConfig.description,
  keywords: [
    "Growth High Level",
    "90 day growth program",
    "ecommerce implementation",
    "1-on-1 growth coach Bangladesh",
    "offer rebuild",
    "growth systems automation",
    "Faisal BH program",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: workshopConfig.path,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.domain}${workshopConfig.path}`,
    title: workshopConfig.title,
    description: workshopConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: "/images/ghl-cover.jpg",
        width: 1400,
        height: 787,
        alt: "Growth High Level 90-day program with Faisal BH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: workshopConfig.title,
    description: workshopConfig.description,
    creator: siteConfig.twitter,
    images: ["/images/ghl-cover.jpg"],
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

export default function GrowthHighLevelLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className={`${interDisplay.variable} workshop-theme`}>{children}</div>
  );
}
