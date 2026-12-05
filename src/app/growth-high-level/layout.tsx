import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import { workshopConfig } from "@/lib/workshop";
import { siteConfig } from "@/lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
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
    <div className={`${poppins.variable} workshop-theme`}>{children}</div>
  );
}
