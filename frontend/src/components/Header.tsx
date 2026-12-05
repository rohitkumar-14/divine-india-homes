"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ProjectItem, ServiceItem, SiteContent } from "@/lib/types";
import { getPrimaryDriveImageUrl } from "@/lib/drive";
import DriveImage from "./DriveImage";

interface HeaderProps {
  siteContent: SiteContent;
  services: ServiceItem[];
  projects: ProjectItem[];
}

export default function Header({ siteContent, services, projects }: HeaderProps) {
  const pathname = usePathname();
  const { brand, contact } = siteContent;
  const logoSrc = getPrimaryDriveImageUrl(brand.logoUrl, 360) || "/images/logo-white.webp";
  const ctaText = siteContent.hero.ctaText || "Free Consultation";

  const closeExtra = () => {
    if (typeof window !== "undefined") {
      document.getElementById("extra-wrap")?.classList.remove("open");
    }
  };

  return (
    <>
      {/* header begin */}
      <header className="transparent">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="de-flex sm-pt10">
                <div className="de-flex-col">
                  {/* logo begin */}
                  <div id="logo">
                    <Link href="/">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="logo-main" src={logoSrc} alt={brand.name} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="logo-scroll" src={logoSrc} alt={brand.name} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="logo-mobile" src={logoSrc} alt={brand.name} />
                    </Link>
                  </div>
                  {/* logo end */}
                </div>

                <div className="de-flex-col header-col-mid">
                  {/* mainmenu begin */}
                  <ul id="mainmenu">
                    <li>
                      <Link className={`menu-item ${pathname === "/" ? "active" : ""}`} href="/">
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/services" ? "active" : ""}`}
                        href="/services"
                      >
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/interior" ? "active" : ""}`}
                        href="/interior"
                      >
                        Interior
                      </Link>
                      <ul>
                        <li>
                          <Link href="/interior#softair">Softair</Link>
                        </li>
                        <li>
                          <Link href="/interior#about">About Us</Link>
                        </li>
                        <li>
                          <Link href="/interior#team">Team</Link>
                        </li>
                        <li>
                          <Link href="/interior#projects">Projects</Link>
                        </li>
                        <li>
                          <Link href="/interior#3d-work">3D &amp; Work</Link>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/pmc" ? "active" : ""}`}
                        href="/pmc"
                      >
                        PMC
                      </Link>
                      <ul>
                        <li>
                          <Link href="/pmc#overview">PMC Consultancy</Link>
                        </li>
                        <li>
                          <Link href="/pmc#team">Team</Link>
                        </li>
                        <li>
                          <Link href="/pmc#projects">Projects</Link>
                        </li>
                        <li>
                          <Link href="/pmc#shots">Images &amp; Shots</Link>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/contact" ? "active" : ""}`}
                        href="/contact"
                      >
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                  {/* mainmenu end */}
                </div>

                <div className="de-flex-col">
                  <div className="menu_side_area">
                    <Link
                      href={
                        !siteContent.hero.ctaHref || siteContent.hero.ctaHref === "/contact"
                          ? "/consultation"
                          : siteContent.hero.ctaHref
                      }
                      className="btn-main fx-slide"
                    >
                      <span>{ctaText}</span>
                    </Link>
                    <span id="menu-btn" />
                  </div>

                  <div id="btn-extra">
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* header close */}

      {/* overlay content begin */}
      <div id="extra-wrap" className="dark text-light">
        <div id="btn-close">
          <span />
          <span />
        </div>

        <div id="extra-content">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} className="w-150px" alt={brand.name} />

          <div className="spacer-30-line" />

          <h4 className="mb-3">Latest Projects</h4>
          <div className="row g-4">
            {projects.slice(0, 4).map((proj) => (
              <div key={proj._id} className="col-lg-6">
                <div className="hover">
                  <div className="relative overflow-hidden">
                    <Link
                      href={proj.division === "pmc" ? "/pmc#projects" : "/interior#projects"}
                      onClick={closeExtra}
                      className="d-block hover relative text-light"
                    >
                      <DriveImage
                        src="/images/misc/up-right-arrow.webp"
                        className="abs w-40 p-4 z-2 top-0 end-0 p-4 hover-op-1"
                        alt=""
                        width={160}
                      />
                      <div className="relative overflow-hidden rounded-1">
                        <DriveImage
                          src={proj.coverImageUrl}
                          alt={proj.title}
                          width={500}
                          className="w-100 hover-scale-1-2"
                        />
                      </div>
                      <div className="gradient-edge-top op-5 h-70" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="spacer-30-line" />

          <h4 className="mb-3">Our Services</h4>
          <ul className="ul-check">
            {services.slice(0, 6).map((srv) => (
              <li key={srv._id}>
                <Link href="/services" onClick={closeExtra}>
                  {srv.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="spacer-30-line" />

          <h4>Contact Us</h4>
          <div>
            <i className="icofont-clock-time me-2 id-color" />
            {contact.workingHours}
          </div>
          <div>
            <i className="icofont-location-pin me-2 id-color" />
            {contact.officeAddress}
          </div>
          <div>
            <i className="icofont-envelope me-2 id-color" />
            {contact.emailPrimary}
          </div>

          <div className="spacer-30-line" />

          <h4>About Us</h4>
          <p>{siteContent.footer.aboutShort}</p>

          <div className="social-icons">
            {contact.socialLinks.facebook && (
              <a href={contact.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-facebook-f" />
              </a>
            )}
            {contact.socialLinks.instagram && (
              <a href={contact.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-instagram" />
              </a>
            )}
            {contact.socialLinks.youtube && (
              <a href={contact.socialLinks.youtube} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-youtube" />
              </a>
            )}
            {contact.socialLinks.whatsapp && (
              <a href={contact.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-whatsapp" />
              </a>
            )}
          </div>
        </div>
      </div>
      {/* overlay content end */}
    </>
  );
}
