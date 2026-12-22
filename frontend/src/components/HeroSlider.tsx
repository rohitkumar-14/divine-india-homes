import Link from "next/link";
import type { SiteContent } from "@/lib/types";
import { getPrimaryDriveImageUrl } from "@/lib/drive";

interface HeroSliderProps {
  siteContent: SiteContent;
}

export default function HeroSlider({ siteContent }: HeroSliderProps) {
  const { brand, hero } = siteContent;
  const slides = hero.slides?.length
    ? hero.slides
    : [
        { imageUrl: "/images/slider/1.webp", caption: brand.motto },
        { imageUrl: "/images/slider/2.webp", caption: brand.tagline },
      ];

  return (
    <section
      id="section-intro"
      className="section-dark text-light no-top no-bottom position-relative overflow-hidden z-1000"
    >
      <div className="mh-800 relative">
        <div className="abs" />
        <div className="abs w-80 abs-middle z-2 w-100">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="text-start">
                  <h1 className="fs-sm-10vw mb-0 wow fadeInLeft">{hero.titleLine1}</h1>
                </div>
                <div className="text-lg-end">
                  <h1 className="fs-sm-10vw mb-4 wow fadeInRight" data-wow-delay=".2s">
                    {hero.titleLine2}
                  </h1>
                </div>
              </div>

              <div className="col-lg-4 offset-lg-1">
                <p className="wow fadeInLeft" data-wow-delay=".4s">
                  {hero.description}
                </p>
                <div className="wow fadeInUp" data-wow-delay=".6s">
                  <Link
                    href={
                      !hero.ctaHref || hero.ctaHref === "/contact"
                        ? "/consultation"
                        : hero.ctaHref
                    }
                    className="btn-main fx-slide"
                  >
                    <span>{!hero.ctaText || hero.ctaText === "Free Consultation" ? "Get Consultation" : hero.ctaText}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="abs w-100 bottom-0 z-2 pb-4 sm-hide">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="d-flex justify-content-between">
                  {(hero.pillars || []).map((pillar, idx) => (
                    <div
                      key={idx}
                      className="wow fadeInRight"
                      data-wow-delay={`${0.8 + idx * 0.2}s`}
                    >
                      {pillar}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="swiper" data-0="transform: scale(1);" data-800="transform: scale(1.5);">
          <div className="swiper-wrapper">
            {slides.map((slide, idx) => {
              const bgUrl = getPrimaryDriveImageUrl(slide.imageUrl, 1800) || "/images/slider/1.webp";
              return (
                <div key={`${slide.imageUrl}-${idx}`} className="swiper-slide">
                  <div className="swiper-inner" data-bgimage={`url(${bgUrl})`}>
                    <div className="hero-light-overlay" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
