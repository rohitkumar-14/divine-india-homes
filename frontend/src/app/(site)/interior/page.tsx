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
  title: "Interior (Softair) — Design, Team, Projects & 3D Work",
  description:
    "Discover Softair by Divine India Homes: luxury residential & commercial interiors, our design team, projects, and 3D & executed work.",
  alternates: { canonical: "/interior" },
};

export default async function InteriorPage() {
  const { siteContent, team, projects, galleryShots } = await getSiteBundle();
  const { interiorPage } = siteContent;

  const interiorTeam = team.filter((m) => m.division === "interior" || m.division === "leadership");
  const interiorProjects = projects.filter((p) => p.division === "interior");
  const interior3DShots = galleryShots.filter((g) => g.section === "interior-3d");

  return (
    <>
      <SubpageHero
        title={interiorPage.heroTitle}
        subtitle={interiorPage.heroSubtitle}
        breadcrumb="Interior (Softair)"
        imageUrl={interiorPage.heroImageUrl || "/images/background/2.webp"}
      />

      {/* 1. SOFTAIR */}
      <section id="softair">
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-md-6 wow fadeInLeft">
              <div className="subtitle">{interiorPage.softairSubtitle}</div>
              <h2>{interiorPage.softairTitle}</h2>
              <p className="mb-4">{interiorPage.softairDescription}</p>
              <Link href="/contact" className="btn-main fx-slide">
                <span>Book Consultation</span>
              </Link>
            </div>
            <div className="col-md-6">
              <div className="relative wow zoomIn overflow-hidden rounded-1">
                <DriveImage
                  src={interiorPage.softairImageUrl || "/images/services-landscape/2.webp"}
                  alt={interiorPage.softairTitle}
                  width={1400}
                  className="w-100 rounded-1 wow scaleIn"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section id="about" className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-md-5">
              <div className="relative overflow-hidden rounded-1">
                <DriveImage
                  src={interiorPage.aboutImageUrl || "/images/misc/s1.webp"}
                  alt={interiorPage.aboutHeading}
                  width={1200}
                  className="w-100"
                />
              </div>
            </div>
            <div className="col-md-7">
              <div className="subtitle">About Us &bull; Softair Studio</div>
              <h2>{interiorPage.aboutHeading}</h2>
              <p className="mb-4">{interiorPage.aboutDescription}</p>
              <ul className="ul-check">
                {interiorPage.aboutHighlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TEAM */}
      <div id="team">
        <TeamGrid
          members={interiorTeam}
          subtitle="Team"
          heading="Softair Interior Design Team"
          description="Architects, 3D visualization specialists, and styling directors dedicated to your space."
        />
      </div>

      {/* 4. PROJECTS */}
      <div id="projects">
        <ProjectsShowcase
          projects={interiorProjects}
          subtitle="Projects"
          heading="Interior Projects"
          description="Selected residences, villas, and commercial interiors crafted under Softair."
          layout="grid"
        />
      </div>

      {/* 5. 3D & WORK */}
      <div id="3d-work">
        <LightboxGallery
          items={interior3DShots}
          subtitle="3D & Work"
          heading="3D Visualizations & Executed Work"
          description="Compare our pre-execution 3D concepts alongside completed interior craftsmanship."
        />
      </div>
    </>
  );
}
