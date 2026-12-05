import type { Metadata } from "next";
import { getSiteBundle } from "@/lib/api";
import SubpageHero from "@/components/SubpageHero";
import ConsultationForm from "@/components/ConsultationForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free Consultation & Project Estimator",
  description:
    "Book a free consultation and project estimate with Divine India Homes for Softair Interior Design or Project Management Consultancy (PMC).",
  alternates: { canonical: "/consultation" },
};

export default async function ConsultationPage() {
  const { siteContent } = await getSiteBundle();
  const { contact } = siteContent;

  return (
    <>
      <SubpageHero
        title="Consultation"
        subtitle="We create inspiring interiors and precision-managed builds that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
        breadcrumb="Consultation"
        imageUrl={siteContent.videoSection.thumbnailUrl || "/images/background/2.webp"}
      />

      <section>
        <div className="container">
          <div className="row g-5 align-items-start">
            {/* LEFT */}
            <div className="col-lg-8">
              <div className="bg-light rounded-1 p-40">
                <ConsultationForm />
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-lg-4">
              <div className="mb-4">
                <h4 className="mb-1">Head Studio &amp; PMC Office</h4>
                <p className="mb-0">{contact.officeAddress}</p>
              </div>

              <div className="mb-4">
                <h4 className="mb-1">Phone No.</h4>
                <p className="mb-0">
                  <a href={`tel:${contact.phonePrimary}`}>{contact.phonePrimary}</a>
                  {contact.phoneSecondary && (
                    <>
                      <br />
                      <a href={`tel:${contact.phoneSecondary}`}>{contact.phoneSecondary}</a>
                    </>
                  )}
                </p>
              </div>

              <div className="mb-4">
                <h4 className="mb-1">Email ID</h4>
                <p className="mb-0">
                  <a href={`mailto:${contact.emailPrimary}`}>{contact.emailPrimary}</a>
                  {contact.emailSecondary && (
                    <>
                      <br />
                      <a href={`mailto:${contact.emailSecondary}`}>{contact.emailSecondary}</a>
                    </>
                  )}
                </p>
              </div>

              <div className="mb-4">
                <h4 className="mb-1">Consultation Hours</h4>
                <p className="mb-0">{contact.workingHours}</p>
              </div>

              <div className="mb-4">
                <h4 className="mb-1">Divisions</h4>
                <p className="mb-0">
                  Softair — Bespoke Interior Design &amp; 3D
                  <br />
                  PMC — Project Management Consultancy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
