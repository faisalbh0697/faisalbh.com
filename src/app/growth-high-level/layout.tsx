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
  alternates: {
    canonical: workshopConfig.path,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.domain}${workshopConfig.path}`,
    title: workshopConfig.title,
    description: workshopConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: workshopConfig.title,
    description: workshopConfig.description,
  },
  robots: {
    index: true,
    follow: true,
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
