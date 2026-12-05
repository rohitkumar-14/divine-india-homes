import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getSiteBundle } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const { siteContent } = await getSiteBundle();
  const title =
    siteContent.seo?.defaultTitle || "Divine India Homes | Interior Design (Softair) & PMC";
  const description =
    siteContent.seo?.defaultDescription ||
    "Divine India Homes delivers Softair bespoke interiors and end-to-end Project Management Consultancy (PMC) across India.";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: "%s | Divine India Homes",
    },
    description,
    keywords: siteContent.seo?.keywords || [
      "Divine India Homes",
      "Softair",
      "Interior Design",
      "PMC",
      "Project Management Consultancy",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: SITE_URL,
      siteName: siteContent.brand.name,
      title,
      description,
      images: siteContent.seo?.ogImageUrl ? [{ url: siteContent.seo.ogImageUrl }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/icon.webp" type="image/webp" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
