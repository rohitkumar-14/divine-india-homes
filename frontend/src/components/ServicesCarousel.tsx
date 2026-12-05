import Link from "next/link";
import type { ServiceItem } from "@/lib/types";
import DriveImage from "./DriveImage";

interface ServicesCarouselProps {
  services: ServiceItem[];
  subtitle?: string;
  heading?: string;
  description?: string;
}

export default function ServicesCarousel({
  services,
  subtitle = "Our Services",
  heading = "Design Solutions Made for Living",
  description = "We craft refined interior spaces with thoughtful planning and detail, combining style and comfort to create functional environments that reflect your personality and elevate everyday living with timeless appeal.",
}: ServicesCarouselProps) {
  const getTargetHref = (division: ServiceItem["division"]) => {
    if (division === "PMC") return "/pmc";
    if (division === "Softair" || division === "Interior") return "/interior";
    return "/services";
  };

  return (
    <section className="bg-color-op-1">
      <div className="container">
        <div className="row mb-3 g-4 align-items-center justify-content-between">
          <div className="col-lg-4 wow fadeIn" data-wow-delay=".2s">
            <div className="subtitle">{subtitle}</div>
            <h2 className="wow fadeInRight">{heading}</h2>
          </div>

          <div className="col-lg-4">
            <p>{description}</p>
          </div>

          <div className="col-lg-4">
            <div className="relative">
              <div className="de-custom-nav d-flex flex-end" data-target="#services-carousel">
                <div className="d-prev circle" />
                <div className="d-next circle" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div className="row g-4">
          <div className="col-lg-12">
            <div
              id="services-carousel"
              className="owl-4-cols-center owl-carousel owl-theme wow fadeIn"
              data-wow-delay=".2s"
            >
              {services.map((service) => (
                <div key={service._id} className="item">
                  <div className="hover">
                    <div className="relative overflow-hidden">
                      <Link
                        href={getTargetHref(service.division)}
                        className="d-block hover relative text-light"
                      >
                        <DriveImage
                          src="/images/misc/up-right-arrow.webp"
                          className="abs w-80px p-20 z-2 top-0 end-0 p-4 hover-op-1"
                          alt=""
                          width={160}
                        />
                        <div className="abs z-4 p-4 pb-0 bottom-0 mb-0">
                          <h2 className="fs-40">{service.title}</h2>
                        </div>
                        <div className="relative overflow-hidden rounded-1 wow scaleIn" data-wow-duration="1.5s">
                          <DriveImage
                            src={service.imageUrl}
                            alt={service.title}
                            width={900}
                            className="w-100 hover-scale-1-2"
                          />
                        </div>
                        <div className="gradient-edge-bottom h-70" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
