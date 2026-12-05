"use client";

import { useState } from "react";
import { extractDriveFileId, resolveVideoEmbedUrl } from "@/lib/drive";
import type { SiteContent } from "@/lib/types";
import DriveImage from "./DriveImage";

interface VideoSectionProps {
  videoSection: SiteContent["videoSection"];
}

export default function VideoSection({ videoSection }: VideoSectionProps) {
  const [driveModalOpen, setDriveModalOpen] = useState(false);
  const isDriveVideo = Boolean(extractDriveFileId(videoSection.videoUrl));
  const embedUrl = resolveVideoEmbedUrl(videoSection.videoUrl);

  return (
    <section aria-label="section" className="p-0 relative overflow-hidden">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <a
              className={`d-block hover ${isDriveVideo ? "" : "popup-youtube"}`}
              href={videoSection.videoUrl || "https://www.youtube.com/watch?v=C6rf51uHWJg"}
              data-bottom-top="transform: scale(1);"
              data-top-bottom="transform: scale(1.5);"
              onClick={
                isDriveVideo
                  ? (e) => {
                      e.preventDefault();
                      setDriveModalOpen(true);
                    }
                  : undefined
              }
            >
              <div className="relative overflow-hidden">
                <div className="absolute start-0 w-100 abs-middle fs-36 text-white text-center z-2">
                  <div className="player bg-dark border-0 circle wow scaleIn">
                    <span />
                  </div>
                </div>
                <div className="absolute w-100 h-100 top-0 bg-dark hover-op-05" />
                <DriveImage
                  src={videoSection.thumbnailUrl || "/images/background/2.webp"}
                  alt={videoSection.heading}
                  width={1800}
                  className="w-100"
                />
              </div>
            </a>
          </div>
        </div>
      </div>

      {driveModalOpen && embedUrl && (
        <div className="intrio-modal-overlay" onClick={() => setDriveModalOpen(false)}>
          <div
            className="relative w-100 bg-dark"
            style={{ maxWidth: "960px", aspectRatio: "16/9" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDriveModalOpen(false)}
              className="btn-main abs top-0 end-0 m-2 z-3 border-0"
              style={{ padding: "6px 14px" }}
            >
              Close &times;
            </button>
            <iframe
              src={embedUrl}
              title={videoSection.heading}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-100 h-100 border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
