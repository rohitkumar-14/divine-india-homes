import type { TestimonialItem } from "@/lib/types";
import DriveImage from "./DriveImage";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  backgroundImageUrl?: string;
}

export default function TestimonialsSection({
  testimonials,
  backgroundImageUrl = "/images/background/1.webp",
}: TestimonialsSectionProps) {
  if (!testimonials.length) return null;

  return (
    <section className="text-light jarallax">
      <DriveImage
        src={backgroundImageUrl}
        alt="Testimonials Background"
        width={1800}
        className="jarallax-img"
      />
      <div className="sw-overlay op-6" />
      <div className="container relative z-2">
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="subtitle">Testimonials</div>
          </div>
          <div className="col-md-7">
            <div className="owl-single-dots owl-carousel owl-theme">
              {testimonials.map((item) => (
                <div key={item._id} className="item">
                  <span className="d-stars d-block mb-3">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <i key={i} className="icofont-star" />
                    ))}
                  </span>
                  <h2 className="mb-4">{item.quote}</h2>
                  <span>
                    {item.authorName}
                    {item.location ? `, ${item.location}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
