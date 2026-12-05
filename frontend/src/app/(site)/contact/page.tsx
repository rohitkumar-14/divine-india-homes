import type { Metadata } from "next";
import { getSiteBundle } from "@/lib/api";
import SubpageHero from "@/components/SubpageHero";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — Query Form for PMC & Interior",
  description:
    "Contact Divine India Homes for Project Management Consultancy (PMC) or Softair Interior Design inquiries.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { siteContent } = await getSiteBundle();
  const { contact } = siteContent;

  return (
    <>
      <SubpageHero
        title="Contact"
        subtitle={contact.subheading}
        breadcrumb="Contact"
        imageUrl={siteContent.videoSection.thumbnailUrl || "/images/background/2.webp"}
      />

      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="subtitle">Direct Contact</div>
              <h2 className="mb-4">{contact.heading}</h2>

              <div className="row g-4">
                <div className="col-md-12">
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

                <div className="col-md-12">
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

                <div className="col-md-12">
                  <h4 className="mb-1">Office Address</h4>
                  <p className="mb-0">{contact.officeAddress}</p>
                </div>

                <div className="col-md-12">
                  <h4 className="mb-1">Working Hours</h4>
                  <p className="mb-0">{contact.workingHours}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <p className="col-lg-10">{contact.subheading}</p>
              <div className="spacer-single" />
              <div className="p-4 p-md-5 bg-light">
                <ContactForm sourcePage="contact-page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
