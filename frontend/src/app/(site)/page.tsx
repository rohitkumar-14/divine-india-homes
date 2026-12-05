import type { Metadata } from "next";
import Link from "next/link";
import { getSiteBundle } from "@/lib/api";
import HeroSlider from "@/components/HeroSlider";
import DriveImage from "@/components/DriveImage";
import ServicesCarousel from "@/components/ServicesCarousel";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExecutionSequenceSection from "@/components/ExecutionSequenceSection";
import VideoSection from "@/components/VideoSection";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { siteContent } = await getSiteBundle();
  return {
    title: siteContent.seo.defaultTitle,
    description: siteContent.seo.defaultDescription,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const { siteContent, services, projects, testimonials } = await getSiteBundle();
  const { brand, about, softairHighlight, pmcHighlight, executionSequence, videoSection, contact } =
    siteContent;

  const featuredProjects = projects.filter((p) => p.isFeaturedOnHome);
  const homeProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: brand.name,
    description: siteContent.seo.defaultDescription,
    telephone: contact.phonePrimary,
    email: contact.emailPrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.officeAddress,
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. BANNER - LOGO - MOTTO */}
      <HeroSlider siteContent={siteContent} />

      {/* 2. ABOUT US - SHORT BRIEF & DETAILS */}
      <section id="about">
        <div className="container">
          <div className="row g-4 gx-5 justify-content-end align-items-center">
            <div className="col-md-4">
              <div className="relative wow zoomIn overflow-hidden rounded-1">
                <DriveImage
                  src={about.imageUrl || "/images/misc/s1.webp"}
                  alt={`About ${brand.name}`}
                  width={1000}
                  className="w-100 rounded-1 wow scaleIn"
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="subtitle">{about.subtitle}</div>
              <h2 className="wow fadeInRight" data-wow-delay=".2s">
                {about.heading}
              </h2>
            </div>
            <div className="col-md-4">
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

      {/* 3. OUR SERVICES */}
      <ServicesCarousel services={services} />

      {/* 4. SOFTAIR */}
      <section id="softair">
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-md-5 wow fadeInLeft">
              <div className="subtitle">{softairHighlight.subtitle}</div>
              <h2 className="fs-40">{softairHighlight.heading}</h2>
              <p>{softairHighlight.description}</p>
              <ul className="ul-check mb-4">
                {softairHighlight.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <Link href="/interior" className="btn-main fx-slide">
                <span>{softairHighlight.ctaText || "Explore Interior (Softair)"}</span>
              </Link>
            </div>
            <div className="col-md-7">
              <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
                <DriveImage
                  src={softairHighlight.imageUrl || "/images/services-landscape/1.webp"}
                  alt="Softair Interior Wing"
                  width={1400}
                  className="w-100 hover-scale-1-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PMC */}
      <section id="pmc" className="bg-dark section-dark text-light">
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-md-7">
              <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
                <DriveImage
                  src={pmcHighlight.imageUrl || "/images/services-landscape/3.webp"}
                  alt="Project Management Consultancy"
                  width={1400}
                  className="w-100 hover-scale-1-2"
                />
              </div>
            </div>
            <div className="col-md-5 wow fadeInRight">
              <div className="subtitle">{pmcHighlight.subtitle}</div>
              <h2 className="fs-40">{pmcHighlight.heading}</h2>
              <p>{pmcHighlight.description}</p>
              <ul className="ul-check mb-4">
                {pmcHighlight.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <Link href="/pmc" className="btn-main fx-slide">
                <span>{pmcHighlight.ctaText || "Explore PMC Division"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 7. LATEST PROJECTS */}
      <ProjectsShowcase projects={homeProjects} layout="carousel" />

      {/* 8. EXECUTION SEQUENCE */}
      <ExecutionSequenceSection steps={executionSequence} />

      {/* 9. VIDEO */}
      <VideoSection videoSection={videoSection} />

      {/* 10. CONTACT US */}
      <section id="contact" className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 gx-5 align-items-start">
            <div className="col-lg-5 wow fadeInLeft">
              <div className="subtitle">Contact Us</div>
              <h2>{contact.heading}</h2>
              <p className="mb-4">{contact.subheading}</p>

              <div className="mb-3">
                <div className="op-5 fs-14 text-uppercase">Phone No.</div>
                <h4>
                  <a href={`tel:${contact.phonePrimary}`}>{contact.phonePrimary}</a>
                </h4>
              </div>
              <div className="mb-3">
                <div className="op-5 fs-14 text-uppercase">Email ID</div>
                <h4>
                  <a href={`mailto:${contact.emailPrimary}`}>{contact.emailPrimary}</a>
                </h4>
              </div>
              <div>
                <div className="op-5 fs-14 text-uppercase">Office Address</div>
                <p className="mb-0">{contact.officeAddress}</p>
              </div>
            </div>

            <div className="col-lg-7 wow fadeInRight">
              <div className="p-4 p-md-5 bg-light">
                <h3 className="mb-4">Query Form</h3>
                <ContactForm sourcePage="home" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
