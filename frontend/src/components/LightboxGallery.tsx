import type { GalleryShotItem } from "@/lib/types";
import { getPrimaryDriveImageUrl } from "@/lib/drive";
import DriveImage from "./DriveImage";

interface LightboxGalleryProps {
  items: GalleryShotItem[];
  subtitle: string;
  heading: string;
  description?: string;
}

export default function LightboxGallery({
  items,
  subtitle,
  heading,
  description,
}: LightboxGalleryProps) {
  return (
    <section className="bg-color-op-1">
      <div className="container">
        <div className="row mb-4 g-4 align-items-center justify-content-between">
          <div className="col-lg-5 wow fadeIn" data-wow-delay=".2s">
            <div className="subtitle">{subtitle}</div>
            <h2 className="wow fadeInRight">{heading}</h2>
          </div>
          <div className="col-lg-5">{description && <p>{description}</p>}</div>
        </div>

        <div className="row g-4">
          {items.map((item) => {
            const fullUrl = getPrimaryDriveImageUrl(item.imageUrl, 1600);
            return (
              <div key={item._id} className="col-lg-4 col-md-6">
                <a href={fullUrl} className="image-popup d-block hover" title={item.title}>
                  <div className="relative overflow-hidden rounded-1">
                    <div className="absolute start-0 w-100 hover-op-1 p-5 abs-middle z-2 text-center text-white z-3">
                      View
                    </div>
                    <div className="absolute start-0 w-100 h-100 overlay-black-5 hover-op-1 z-2" />
                    <DriveImage
                      src={item.imageUrl}
                      alt={item.title}
                      width={1000}
                      className="w-100 hover-scale-1-2"
                    />
                  </div>
                </a>
                <div className="pt-3">
                  <h4 className="mb-1">{item.title}</h4>
                  {item.caption && <p className="fs-14 mb-0 op-75">{item.caption}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
