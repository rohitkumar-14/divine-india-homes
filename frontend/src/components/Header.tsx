"use client";

import { useState } from "react";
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

type DropdownKey = "services" | "interior" | "pmc" | null;

export default function Header({ siteContent, services, projects }: HeaderProps) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const { brand, contact } = siteContent;
  const logoSrc = getPrimaryDriveImageUrl(brand.logoUrl, 360) || "/images/logo-white.webp";
  const ctaText =
    !siteContent.hero.ctaText || siteContent.hero.ctaText === "Free Consultation"
      ? "Get Consultation"
      : siteContent.hero.ctaText;

  const closeExtra = () => {
    if (typeof window !== "undefined") {
      document.getElementById("extra-wrap")?.classList.remove("open");
    }
  };

  const closeMobileMenu = () => {
    setOpenDropdown(null);
    if (typeof window !== "undefined") {
      const header = document.querySelector("header");
      const menuBtn = document.getElementById("menu-btn");
      if (header?.classList.contains("menu-open")) {
        header.classList.remove("menu-open");
        (header as HTMLElement).style.height = "auto";
        menuBtn?.classList.remove("menu-open");
      }
    }
  };

  const toggleMobileDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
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
                      <Link
                        className={`menu-item ${pathname === "/" ? "active" : ""}`}
                        href="/"
                        onClick={closeMobileMenu}
                      >
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/about" ? "active" : ""}`}
                        href="/about"
                        onClick={closeMobileMenu}
                      >
                        About Us
                      </Link>
                    </li>
                    <li className={`has-child ${openDropdown === "services" ? "submenu-open" : ""}`}>
                      <Link
                        className={`menu-item ${pathname === "/services" ? "active" : ""}`}
                        href="/services"
                        onClick={closeMobileMenu}
                      >
                        Services
                      </Link>
                      <span
                        className={`mobile-submenu-toggle ${openDropdown === "services" ? "active" : ""}`}
                        onClick={() => toggleMobileDropdown("services")}
                        role="button"
                        tabIndex={0}
                        aria-label="Toggle Services submenu"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleMobileDropdown("services");
                          }
                        }}
                      />
                      {services.length > 0 && (
                        <ul>
                          {services.map((srv) => (
                            <li key={srv._id}>
                              <Link
                                href={
                                  srv.slug
                                    ? `/services?service=${encodeURIComponent(srv.slug)}`
                                    : "/services"
                                }
                                onClick={closeMobileMenu}
                              >
                                {srv.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                    <li className={`has-child ${openDropdown === "interior" ? "submenu-open" : ""}`}>
                      <a
                        href="#"
                        className={`menu-item menu-non-clickable ${pathname === "/interior" ? "active" : ""}`}
                        aria-haspopup="true"
                        aria-expanded={openDropdown === "interior"}
                        onClick={(e) => {
                          e.preventDefault();
                          if (typeof window !== "undefined" && window.matchMedia("(max-width: 992px)").matches) {
                            toggleMobileDropdown("interior");
                          }
                        }}
                      >
                        Interior
                      </a>
                      <span
                        className={`mobile-submenu-toggle ${openDropdown === "interior" ? "active" : ""}`}
                        onClick={() => toggleMobileDropdown("interior")}
                        role="button"
                        tabIndex={0}
                        aria-label="Toggle Interior submenu"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleMobileDropdown("interior");
                          }
                        }}
                      />
                      <ul>
                        <li>
                          <Link href="/interior" onClick={closeMobileMenu}>
                            Softair
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className={`has-child ${openDropdown === "pmc" ? "submenu-open" : ""}`}>
                      <Link
                        className={`menu-item ${pathname === "/pmc" ? "active" : ""}`}
                        href="/pmc"
                        onClick={closeMobileMenu}
                      >
                        PMC
                      </Link>
                      <span
                        className={`mobile-submenu-toggle ${openDropdown === "pmc" ? "active" : ""}`}
                        onClick={() => toggleMobileDropdown("pmc")}
                        role="button"
                        tabIndex={0}
                        aria-label="Toggle PMC submenu"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleMobileDropdown("pmc");
                          }
                        }}
                      />
                      <ul>
                        <li>
                          <Link href="/pmc" onClick={closeMobileMenu}>
                            Project Management Consultancy - PMC
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <Link
                        className={`menu-item ${pathname === "/contact" ? "active" : ""}`}
                        href="/contact"
                        onClick={closeMobileMenu}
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
                <Link
                  href={
                    srv.slug
                      ? `/services?service=${encodeURIComponent(srv.slug)}`
                      : "/services"
                  }
                  onClick={closeExtra}
                >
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
