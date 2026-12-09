import type { Metadata } from "next";
import { getSiteBundle } from "@/lib/api";
import SubpageHero from "@/components/SubpageHero";
import DriveImage from "@/components/DriveImage";
import TestimonialsSection from "@/components/TestimonialsSection";
import TeamGrid from "@/components/TeamGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us — Interior Design (Softair) & PMC",
  description:
    "Learn about Divine India Homes — uniting Softair bespoke interior design and end-to-end Project Management Consultancy (PMC) to turn your vision into reality.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { siteContent, team, testimonials } = await getSiteBundle();
  const { brand, about, videoSection } = siteContent;

  return (
    <>
      <SubpageHero
        title="About Us"
        subtitle="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
        breadcrumb="About Us"
        imageUrl={videoSection.thumbnailUrl || "/images/background/2.webp"}
      />

      {/* About Story, Signature & Counters */}
      <section>
        <div className="container">
          <div className="row g-4 gx-5 justify-content-end align-items-center">
            <div className="col-md-6">
              <div className="relative wow zoomIn overflow-hidden rounded-1">
                <DriveImage
                  src={about.imageUrl || "/images/misc/s1.webp"}
                  alt={`About ${brand.name}`}
                  width={1000}
                  className="w-100 rounded-1 wow scaleIn"
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="subtitle">{about.subtitle || "About Us"}</div>
              <h2 className="wow fadeInRight" data-wow-delay=".2s">
                {about.heading}
              </h2>
              <p className="wow fadeInRight" data-wow-delay=".4s">
                {about.shortBrief} {about.detailedDescription}
              </p>
              <div className="text-end wow fadeInRight" data-wow-delay=".6s">
                <DriveImage
                  src="/images/misc/signature.webp"
                  className="w-150px"
                  alt={brand.signatureName}
                  width={300}
                />
                <h3 className="hs-5">{brand.signatureName}</h3>
              </div>
            </div>
          </div>

          <div className="spacer-double" />

          <div className="row g-4">
            {about.stats.map((stat, idx) => (
              <div key={idx} className="col-md-3 col-sm-6">
                <div className="de_count wow fadeInRight" data-wow-delay={`.${idx * 2}s`}>
                  <h3 className="fs-40 mb-0">
                    <span className="timer" data-to={stat.value} data-speed="3000">
                      0
                    </span>
                    {stat.suffix}
                  </h3>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Our Team */}
      <TeamGrid members={team} />
    </>
  );
}
