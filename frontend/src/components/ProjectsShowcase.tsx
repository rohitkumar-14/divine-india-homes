"use client";

import { useState } from "react";
import type { ProjectItem } from "@/lib/types";
import DriveImage from "./DriveImage";

interface ProjectsShowcaseProps {
  projects: ProjectItem[];
  subtitle?: string;
  heading?: string;
  description?: string;
  layout?: "carousel" | "grid";
}

export default function ProjectsShowcase({
  projects,
  subtitle = "Latest Projects",
  heading = "Thoughtfully Designed Spaces That Inspire",
  description = "Explore a curated selection of our recent interior projects, where each space is thoughtfully designed to balance aesthetics and function while showcasing our attention to detail and timeless design approach.",
  layout = "carousel",
}: ProjectsShowcaseProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const renderCard = (project: ProjectItem) => (
    <div className="hover">
      <div className="relative overflow-hidden">
        <a
          href="#project-detail"
          onClick={(e) => {
            e.preventDefault();
            setSelected(project);
          }}
          className="d-block hover relative text-light"
        >
          <DriveImage
            src="/images/misc/up-right-arrow.webp"
            className="abs w-80px p-20 z-2 top-0 end-0 p-4 hover-op-1"
            alt=""
            width={160}
          />
          <div className="abs w-50 z-4 p-4 mb-0">
            <h2 className="fs-36">{project.title}</h2>
          </div>
          <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
            <DriveImage
              src={project.coverImageUrl}
              alt={project.title}
              width={1200}
              className="w-100 hover-scale-1-2"
            />
          </div>
          <div className="gradient-edge-top op-5 h-70" />
          <div className="extra-text abs lh-1 m-4 bottom-0 z-4 d-flex">
            {(project.tags || []).slice(0, 3).map((tag) => (
              <div key={tag} className="bg-blur p-2 me-2">
                {tag}
              </div>
            ))}
          </div>
        </a>
      </div>
    </div>
  );

  return (
    <section>
      <div className="container">
        <div className="row mb-3 g-4 align-items-center justify-content-between">
          <div className="col-lg-4 wow fadeIn" data-wow-delay=".2s">
            <div className="subtitle">{subtitle}</div>
            <h2 className="mb-2 wow fadeInRight">{heading}</h2>
          </div>

          <div className="col-lg-4">
            <p>{description}</p>
          </div>

          <div className="col-lg-4">
            {layout === "carousel" && (
              <div className="relative">
                <div className="de-custom-nav d-flex flex-end" data-target="#projects-carousel">
                  <div className="d-prev circle" />
                  <div className="d-next circle" />
                </div>
              </div>
            )}
          </div>

          <div className="col-lg-12">
            {layout === "carousel" ? (
              <div id="projects-carousel" className="owl-carousel owl-theme owl-2-cols">
                {projects.map((project) => (
                  <div key={project._id} className="item">
                    {renderCard(project)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="row g-4">
                {projects.map((project) => (
                  <div key={project._id} className="col-lg-6">
                    {renderCard(project)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <div className="intrio-modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="bg-light text-dark w-100"
            style={{ maxWidth: "860px", maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <DriveImage
                src={selected.coverImageUrl}
                alt={selected.title}
                width={1400}
                className="w-100"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="btn-main abs top-0 end-0 m-3 border-0"
                style={{ padding: "8px 16px" }}
              >
                Close &times;
              </button>
            </div>
            <div className="p-4 p-md-5">
              <div className="subtitle">
                {selected.division === "pmc" ? "PMC Division" : "Softair Interior"}
              </div>
              <h2 className="fs-36 mb-3">{selected.title}</h2>
              <p className="mb-4">{selected.description}</p>
              <div className="mb-4">
                {selected.client && (
                  <div className="d-flex justify-content-between border-bottom p-2">
                    <div>Client</div>
                    <div>{selected.client}</div>
                  </div>
                )}
                {selected.location && (
                  <div className="d-flex justify-content-between border-bottom p-2">
                    <div>Location</div>
                    <div>{selected.location}</div>
                  </div>
                )}
                {selected.area && (
                  <div className="d-flex justify-content-between border-bottom p-2">
                    <div>Area</div>
                    <div>{selected.area}</div>
                  </div>
                )}
                {selected.year && (
                  <div className="d-flex justify-content-between border-bottom p-2">
                    <div>Year</div>
                    <div>{selected.year}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
