import { Suspense, type ReactNode } from "react";
import Script from "next/script";
import { getSiteBundle } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import IntrioRuntime from "@/components/IntrioRuntime";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const bundle = await getSiteBundle();

  return (
    <>
      {/* eslint-disable @next/next/no-css-tags */}
      <link rel="stylesheet" href="/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/css/plugins.css" />
      <link rel="stylesheet" href="/css/swiper.css" />
      <link rel="stylesheet" href="/css/style.css" />
      <link rel="stylesheet" href="/css/coloring.css" />
      <link rel="stylesheet" href="/css/colors/scheme-01.css" />
      <link rel="stylesheet" href="/css/intrio-next.css" />
      {/* eslint-enable @next/next/no-css-tags */}

      <div id="wrapper">
        <Header
          siteContent={bundle.siteContent}
          services={bundle.services}
          projects={bundle.projects}
        />
        <main>
          <BackToTop />
          <div id="de-loader" />
          {children}
        </main>
        <Footer siteContent={bundle.siteContent} />
      </div>

      <Script src="/js/vendors.js" strategy="afterInteractive" />
      <Script src="/js/swiper.js" strategy="afterInteractive" />
      <Suspense fallback={null}>
        <IntrioRuntime />
      </Suspense>
    </>
  );
}
