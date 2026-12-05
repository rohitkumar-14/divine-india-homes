import Link from "next/link";
import type { SiteContent } from "@/lib/types";
import DriveImage from "./DriveImage";

interface FooterProps {
  siteContent: SiteContent;
}

export default function Footer({ siteContent }: FooterProps) {
  const { brand, contact, footer } = siteContent;
  const socials = contact.socialLinks;

  return (
    <footer className="text-light section-dark">
      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-md-6">
            <DriveImage
              src={brand.logoUrl || "/images/logo-white.webp"}
              alt={brand.name}
              width={360}
              className="w-170px mb-2"
            />
            <div className="fs-13 text-uppercase op-75" style={{ letterSpacing: "2px" }}>
              {brand.name} &bull; {brand.motto}
            </div>
            <div className="spacer-single" />
            <div className="row g-4">
              <div className="col-md-6">
                <div className="widget">
                  <h2 className="hs-5">Quick Links</h2>
                  <ul>
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/services">Our Services</Link>
                    </li>
                    <li>
                      <Link href="/interior">Interior (Softair)</Link>
                    </li>
                    <li>
                      <Link href="/pmc">PMC Consultancy</Link>
                    </li>
                    <li>
                      <Link href="/contact">Contact Us</Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-md-6">
                <div className="widget">
                  <h2 className="hs-5">Divisions</h2>
                  <ul>
                    <li>
                      <Link href="/interior#softair">Softair Design Studio</Link>
                    </li>
                    <li>
                      <Link href="/interior#3d-work">3D &amp; Executed Work</Link>
                    </li>
                    <li>
                      <Link href="/pmc#overview">PMC Governance</Link>
                    </li>
                    <li>
                      <Link href="/pmc#shots">Images &amp; Shots</Link>
                    </li>
                    <li>
                      <Link href="/admin/login">Admin Portal</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="social-icons mb-sm-30 text-center">
              {socials.facebook && (
                <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <i className="fa-brands fa-facebook-f" />
                </a>
              )}
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram" />
                </a>
              )}
              {socials.youtube && (
                <a href={socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <i className="fa-brands fa-youtube" />
                </a>
              )}
              {socials.linkedin && (
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <i className="fa-brands fa-linkedin-in" />
                </a>
              )}
              {socials.whatsapp && (
                <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp" />
                </a>
              )}
            </div>
          </div>

          <div className="col-md-6">
            <Link href="/contact" className="d-flex align-items-center justify-content-between text-light">
              <h2>Get in Touch</h2>
              <DriveImage src="/images/ui/up-right-arrow.webp" className="w-60px op-5" alt="" width={120} />
            </Link>

            <div className="widget">
              <div className="op-5 fs-15">Email</div>
              <h3>
                <a href={`mailto:${contact.emailPrimary}`}>{contact.emailPrimary}</a>
              </h3>

              <div className="spacer-20" />

              <div className="op-5 fs-15">Phone</div>
              <h3>
                <a href={`tel:${contact.phonePrimary}`}>{contact.phonePrimary}</a>
              </h3>

              <div className="spacer-20" />

              <div className="op-5 fs-15">Office Location</div>
              <h3>{contact.officeAddress}</h3>

              <div className="spacer-20" />
            </div>
          </div>
        </div>
      </div>
      <div className="subfooter">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">{footer.copyrightText}</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
