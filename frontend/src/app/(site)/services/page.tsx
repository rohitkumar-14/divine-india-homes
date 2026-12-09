import type { Metadata } from "next";
import Link from "next/link";
import { getSiteBundle } from "@/lib/api";
import SubpageHero from "@/components/SubpageHero";
import DriveImage from "@/components/DriveImage";
import ExecutionSequenceSection from "@/components/ExecutionSequenceSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services — Interior (Softair) & PMC",
  description:
    "Explore Divine India Homes services across Softair luxury interior design and Project Management Consultancy (PMC).",
  alternates: { canonical: "/services" },
};

interface ServicesPageProps {
  searchParams?: Promise<{ service?: string }>;
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const { siteContent, services } = await getSiteBundle();
  const resolvedParams = searchParams ? await searchParams : {};
  const selectedSlug = resolvedParams?.service?.trim();
  const selectedService = selectedSlug
    ? services.find((s) => s.slug === selectedSlug)
    : undefined;
  const orderedServices = selectedService
    ? [selectedService, ...services.filter((s) => s._id !== selectedService._id)]
    : services;

  return (
    <>
      <SubpageHero
        title={selectedService ? selectedService.title : "Services"}
        subtitle="We create inspiring interiors under Softair and govern construction builds with disciplined Project Management Consultancy (PMC)."
        breadcrumbs={
          selectedService
            ? [{ label: "Services", href: "/services" }, { label: selectedService.title }]
            : [{ label: "Services" }]
        }
        imageUrl={siteContent.videoSection.thumbnailUrl || "/images/background/2.webp"}
      />

      {/* Intrio services-style-2 alternating rows */}
      <section>
        <div className="container">
          {orderedServices.map((service, idx) => {
            const isEven = idx % 2 === 1;
            const targetHref =
              service.division === "PMC"
                ? "/pmc"
                : service.division === "Softair" || service.division === "Interior"
                ? "/interior"
                : "/contact";

            return (
              <div key={service._id}>
                <div id={service.slug || undefined} className="service-item hover relative">
                  <Link href={targetHref} className="abs d-block w-100 h-100 z-2" />
                  <div className="row g-4 gx-5 align-items-center">
                    {isEven ? (
                      <>
                        <div className="col-md-7">
                          <div className="relative overflow-hidden">
                            <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
                              <DriveImage
                                src={
                                  service.imageUrl ||
                                  `/images/services-landscape/${(idx % 6) + 1}.webp`
                                }
                                alt={service.title}
                                width={1200}
                                className="w-100 hover-scale-1-2"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-5">
                          <div className="subtitle">{service.division}</div>
                          <h2 className="fs-40 wow fadeInUp" data-wow-delay=".3s">{service.title}</h2>
                          <p className="wow fadeInUp" data-wow-delay=".5s">{service.fullDescription || service.shortDescription}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="col-md-5">
                          <div className="subtitle">{service.division}</div>
                          <h2 className="fs-40 wow fadeInUp" data-wow-delay=".3s">{service.title}</h2>
                          <p className="wow fadeInUp" data-wow-delay=".5s">{service.fullDescription || service.shortDescription}</p>
                        </div>
                        <div className="col-md-7">
                          <div className="relative overflow-hidden">
                            <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
                              <DriveImage
                                src={
                                  service.imageUrl ||
                                  `/images/services-landscape/${(idx % 6) + 1}.webp`
                                }
                                alt={service.title}
                                width={1200}
                                className="w-100 hover-scale-1-2"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                {idx < services.length - 1 && <div className="spacer-double" />}
              </div>
            );
          })}
        </div>
      </section>

      <ExecutionSequenceSection steps={siteContent.executionSequence} />
    </>
  );
}
