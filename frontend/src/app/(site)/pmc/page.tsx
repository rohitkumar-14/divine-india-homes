import type { Metadata } from "next";
import Link from "next/link";
import { getSiteBundle } from "@/lib/api";
import SubpageHero from "@/components/SubpageHero";
import DriveImage from "@/components/DriveImage";
import TeamGrid from "@/components/TeamGrid";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import LightboxGallery from "@/components/LightboxGallery";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PMC — Project Management Consultancy",
  description:
    "Divine India Homes PMC division: cost engineering, BOQ audits, QA/QC inspections, site supervision, PMC team, projects, and images & shots.",
  alternates: { canonical: "/pmc" },
};

export default async function PmcPage() {
  const { siteContent, team, projects, galleryShots } = await getSiteBundle();
  const { pmcPage } = siteContent;

  const pmcTeam = team.filter((m) => m.division === "pmc" || m.division === "leadership");
  const pmcProjects = projects.filter((p) => p.division === "pmc");
  const pmcShots = galleryShots.filter((g) => g.section === "pmc-shots");

  return (
    <>
      <SubpageHero
        title={pmcPage.heroTitle}
        subtitle={pmcPage.heroSubtitle}
        breadcrumb="PMC"
        imageUrl={pmcPage.heroImageUrl || "/images/background/2.webp"}
      />

      {/* 1. PMC (Project Management Consultancy) */}
      <section id="overview">
        <div className="container">
          <div className="row g-4 gx-5 align-items-center mb-5">
            <div className="col-md-6 wow fadeInLeft">
              <div className="subtitle">{pmcPage.overviewSubtitle}</div>
              <h2>{pmcPage.overviewTitle}</h2>
              <p className="mb-4">{pmcPage.overviewDescription}</p>
              <Link href="/contact" className="btn-main fx-slide">
                <span>Request PMC Proposal</span>
              </Link>
            </div>
            <div className="col-md-6">
              <div className="relative wow zoomIn overflow-hidden rounded-1">
                <DriveImage
                  src={pmcPage.overviewImageUrl || "/images/services-landscape/5.webp"}
                  alt={pmcPage.overviewTitle}
                  width={1400}
                  className="w-100 rounded-1 wow scaleIn"
                />
              </div>
            </div>
          </div>

          <div className="spacer-single" />

          <div className="row justify-content-center">
            {pmcPage.pillars.map((pillar, idx) => {
              const icons = [
                "fa-solid fa-drafting-compass fa-2x",
                "fa-solid fa-file-invoice-dollar fa-2x",
                "fa-solid fa-shield-halved fa-2x",
                "fa-solid fa-clipboard-check fa-2x",
              ];
              return (
                <div
                  key={idx}
                  data-wow-delay={`${0.2 * (idx + 1)}s`}
                  className={`col-6 col-md-3 de-step wow fadeInRight ${
                    idx < pmcPage.pillars.length - 1 ? "de-step-arrow" : ""
                  }`}
                >
                  <div className="de-step-icon">
                    <i className={icons[idx % icons.length]} />
                  </div>
                  <h2 className="hs-4">{pillar.title}</h2>
                  <p>{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. TEAM */}
      <div id="team" className="bg-color-op-1">
        <TeamGrid
          members={pmcTeam}
          subtitle="PMC Team"
          heading="Project Directors & QA/QC Engineers"
          description="Civil engineers, MEP leads, and planning managers protecting your build's budget and schedule."
        />
      </div>

      {/* 3. PROJECTS */}
      <div id="projects">
        <ProjectsShowcase
          projects={pmcProjects}
          subtitle="PMC Projects"
          heading="Managed Developments & Fit-Outs"
          description="Commercial, hospitality, and residential developments delivered under Divine India Homes PMC."
          layout="grid"
        />
      </div>

      {/* 4. IMAGES & SHOTS */}
      <div id="shots">
        <LightboxGallery
          items={pmcShots}
          subtitle="Images & Shots"
          heading="Site Supervision & Inspection Shots"
          description="On-site engineering audits, reinforcement checks, MEP commissioning, and snag-free handovers."
        />
      </div>
    </>
  );
}
